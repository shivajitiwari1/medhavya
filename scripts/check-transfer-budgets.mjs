import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import zlib from 'node:zlib'

/**
 * Route-level transfer budget checks for the production build.
 *
 * Measures the gzipped JavaScript transfer size Next.js assigns to each
 * static route from the build manifest and fails when a route exceeds its
 * budget. Budgets are expressed in bytes (gzipped transfer size) and can be
 * overridden per route with `--budget=<route>=<bytes>`.
 */

const DEFAULT_BUDGETS_KB = {
  '/': 150,
  '/about': 150,
  '/ai-automation': 170,
  '/blog': 150,
  '/book-demo': 150,
  '/careers': 150,
  '/contact': 150,
  '/documentation': 140,
  '/faq': 140,
  '/portfolio': 150,
  '/pricing': 150,
  '/privacy': 140,
  '/products': 170,
  '/refund': 140,
  '/services': 170,
  '/solutions': 140,
  '/terms': 140,
}

function gzipSize(filePath) {
  const buffer = readFileSync(filePath)
  return zlib.gzipSync(buffer).length
}

function main() {
  const overrides = {}
  for (const arg of process.argv.slice(2)) {
    const match = /^--budget=([^=]+)=(\d+)$/.exec(arg)
    if (match) overrides[match[1]] = Number(match[2])
  }

  const build = JSON.parse(readFileSync(join(process.cwd(), '.next', 'build-manifest.json'), 'utf8'))
  const entries = build.pagesChunkGroupBootstrapParams ?? {}

  const exceeded = []
  const rows = []

  for (const [key, group] of Object.entries(entries)) {
    if (!key.endsWith('/page')) continue
    const route = key.slice(0, -'/page'.length)
    if (route.startsWith('/api') || route.startsWith('/admin') || route.startsWith('/_')) continue

    const chunks = group?.otherChunks ?? []
    const bytes = chunks.reduce((sum, file) => sum + gzipSize(join(process.cwd(), '.next', file)), 0)
    const budgetKb = overrides[route] ?? DEFAULT_BUDGETS_KB[route]
    if (budgetKb === undefined) continue

    const budgetBytes = budgetKb * 1024
    rows.push({ route, bytes, budgetBytes })

    if (bytes > budgetBytes) {
      exceeded.push({ route, bytes, budgetBytes })
    }
  }

  for (const row of rows.sort((a, b) => a.route.localeCompare(b.route))) {
    const status = row.bytes > row.budgetBytes ? 'OVER BUDGET' : 'ok'
    console.log(`  ${row.route}\t${row.bytes}\tbytes\tbudget ${row.budgetBytes}\t${status}`)
  }

  if (exceeded.length > 0) {
    console.error('\nRoute transfer budget exceeded:')
    for (const { route, bytes, budgetBytes } of exceeded) {
      console.error(`  ${route}: ${bytes} bytes > ${budgetBytes} bytes`)
    }
    process.exit(1)
  }

  console.log(`\nAll ${rows.length} measured routes are within transfer budgets.`)
}

main()

import { NextResponse, type NextRequest } from 'next/server'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const report = await request.json()
    const cspReport = report['csp-report'] ?? report
    console.error(JSON.stringify({
      event: 'csp_violation',
      requestId: cspReport['document-uri'] ?? 'unknown',
      blockedUri: cspReport['blocked-uri'],
      directive: cspReport['violated-directive'],
      effectiveDirective: cspReport['effective-directive'],
      statusCode: cspReport['status-code'],
      referrer: cspReport['referrer'],
      sourceFile: cspReport['source-file'],
      lineNumber: cspReport['line-number'],
      columnNumber: cspReport['column-number'],
    }))
    return new NextResponse(null, { status: 204 })
  } catch {
    return new NextResponse(null, { status: 400 })
  }
}

export function GET() {
  return new NextResponse(null, { status: 405, headers: { Allow: 'POST' } })
}

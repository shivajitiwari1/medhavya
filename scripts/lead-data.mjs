import { createReadStream, closeSync, openSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { resolve } from 'node:path'
import { DatabaseSync, backup } from 'node:sqlite'

const [command, databasePath, filePath] = process.argv.slice(2)
if (!['backup', 'import-jsonl'].includes(command) || !databasePath || !filePath ||
  resolve(databasePath) === resolve(filePath)) {
  console.error('Usage: node scripts/lead-data.mjs backup|import-jsonl DATABASE FILE')
  process.exit(2)
}

let database
try {
  database = new DatabaseSync(resolve(databasePath), { readOnly: command === 'backup' })
  if (command === 'backup') {
    const filename = resolve(filePath)
    // Exclusive creation prevents overwriting an earlier backup.
    closeSync(openSync(filename, 'wx', 0o600))
    await backup(database, filename)
    console.log('Backup saved.')
  } else {
    const insert = database.prepare(`
      INSERT INTO leads (id, received_at, status, name, email, company, interest, payload)
      VALUES (?, ?, 'NEW', ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING
    `)
    const input = createInterface({ input: createReadStream(resolve(filePath)), crlfDelay: Infinity })
    let scanned = 0
    let imported = 0
    database.exec('BEGIN IMMEDIATE')
    try {
      for await (const line of input) {
        if (!line.trim()) continue
        scanned += 1
        const lead = JSON.parse(line)
        const keys = ['id', 'receivedAt', 'name', 'email', 'company', 'interest', 'requirements']
        if (!lead || keys.some((key) => typeof lead[key] !== 'string') ||
          !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(lead.id) ||
          !Number.isFinite(Date.parse(lead.receivedAt)) || lead.consent !== true || lead.status !== 'new') {
          throw new Error('Invalid legacy record')
        }
        imported += Number(insert.run(lead.id, lead.receivedAt, lead.name, lead.email,
          lead.company, lead.interest, JSON.stringify(lead)).changes)
      }
      database.exec('COMMIT')
      console.log(`Imported ${imported} of ${scanned} records. Existing IDs were preserved.`)
    } catch {
      database.exec('ROLLBACK')
      throw new Error(`Import rolled back after reading ${scanned} records.`)
    }
  }
} catch (error) {
  console.error(command === 'import-jsonl' ? 'Import failed. Check the initialized database and JSONL file.' :
    'Backup failed. Check the source database and use a new output location.')
  if (error instanceof Error && error.message.startsWith('Import rolled back')) console.error(error.message)
  process.exitCode = 1
} finally {
  database?.close()
}

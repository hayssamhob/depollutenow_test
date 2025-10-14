#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import {flatten, ensureDir} from './sanity-i18n-utils.mjs'

const ROOT = process.cwd()
const backupPath = path.join(ROOT, 'public', 'locales', 'en', 'translation.json.backup')
const outDir = path.join(ROOT, 'tmp')
const outFile = path.join(outDir, 'restore-from-backup.ndjson')

if (!fs.existsSync(backupPath)) {
  console.error(`[restore] Backup not found: ${backupPath}`)
  process.exit(1)
}

const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'))
const topNamespaces = Object.keys(backup)
const lines = []

for (const ns of topNamespaces) {
  const data = backup[ns]
  if (!data || typeof data !== 'object') continue
  const flat = flatten(data)
  for (const [key, value] of Object.entries(flat)) {
    if (typeof value === 'undefined' || value === null) continue
    const id = `translation.${ns}.${key.replace(/\s+/g,'_')}`
    lines.push(JSON.stringify({
      _id: id,
      _type: 'translation',
      namespace: ns,
      key,
      en: String(value)
    }))
  }
}

ensureDir(outDir)
fs.writeFileSync(outFile, lines.join('\n') + '\n', 'utf8')
console.log(`[restore] Wrote ${lines.length} docs to ${outFile}`)

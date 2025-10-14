#!/usr/bin/env node
import path from 'node:path'
import fs from 'node:fs'
import {walkDir, readJSON, flatten, slugKey, ensureDir} from './sanity-i18n-utils.mjs'

const ROOT = path.resolve(process.cwd())
const LOCALES_DIR = path.join(ROOT, 'public', 'locales')
const OUT_DIR = path.join(ROOT, 'tmp')
const OUT_FILE = path.join(OUT_DIR, 'translations.ndjson')

function nsFromFilename(filePath){
  const base = path.basename(filePath)
  return base.replace(/\.json$/,'')
}

function main(){
  if (!fs.existsSync(LOCALES_DIR)) {
    console.error(`[i18n:push:cli] locales dir not found: ${LOCALES_DIR}`)
    process.exit(1)
  }
  ensureDir(OUT_DIR)
  const files = walkDir(LOCALES_DIR).filter(p=>p.endsWith('.json'))

  const docMap = new Map() // id -> doc

  for (const file of files){
    const rel = path.relative(LOCALES_DIR, file)
    const [lng, filename] = rel.split(path.sep)
    if (!lng || !filename) continue
    const ns = nsFromFilename(filename)
    const json = readJSON(file)
    const flat = flatten(json)
    for (const [k, v] of Object.entries(flat)){
      if (typeof v === 'undefined' || v === null) continue
      const id = `translation.${slugKey(ns)}.${slugKey(k)}`
      const existing = docMap.get(id) || {_id:id, _type:'translation', namespace: ns, key: k}
      existing[lng] = String(v)
      docMap.set(id, existing)
    }
  }

  // Write NDJSON
  const out = Array.from(docMap.values()).map((d)=>JSON.stringify(d)).join('\n') + '\n'
  fs.writeFileSync(OUT_FILE, out, 'utf8')
  console.log(`[i18n:push:cli] Wrote ${docMap.size} docs to ${OUT_FILE}`)
}

main()

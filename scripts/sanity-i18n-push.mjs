#!/usr/bin/env node
import dotenv from 'dotenv'
// Load .env.local first (if present), then default .env
dotenv.config({ path: '.env.local', override: true })
dotenv.config()
import path from 'node:path'
import fs from 'node:fs'
import {createClient} from '@sanity/client'
import {walkDir, readJSON, flatten, slugKey} from './sanity-i18n-utils.mjs'

const ROOT = path.resolve(process.cwd())
const LOCALES_DIR = path.join(ROOT, 'public', 'locales')

const projectId = process.env.VITE_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID || 'zlmud7gz'
const dataset = process.env.VITE_SANITY_DATASET || process.env.SANITY_DATASET || 'production'
const token = process.env.SANITY_WRITE_TOKEN

if (!token) {
  console.error('[i18n:push] Missing SANITY_WRITE_TOKEN in environment')
  process.exit(1)
}

const client = createClient({projectId, dataset, apiVersion: '2025-01-01', token, useCdn: false})

function nsFromFilename(filePath){
  const base = path.basename(filePath)
  return base.replace(/\.json$/,'')
}

async function main(){
  if (!fs.existsSync(LOCALES_DIR)) {
    console.error(`[i18n:push] locales dir not found: ${LOCALES_DIR}`)
    process.exit(1)
  }

  const files = walkDir(LOCALES_DIR).filter(p=>p.endsWith('.json'))
  const tx = client.transaction()
  let count = 0

  for (const file of files){
    const rel = path.relative(LOCALES_DIR, file)
    const [lng, filename] = rel.split(path.sep)
    if (!lng || !filename) continue
    const fileNs = nsFromFilename(filename)
    // read and flatten
    const json = readJSON(file)
    const flat = flatten(json)
    for (const [rawKey, v] of Object.entries(flat)){
      if (typeof v === 'undefined' || v === null) continue
      // Normalize pseudo-namespace 'translation' by splitting 'ns.key'
      let k = rawKey
      let ns = fileNs
      if (fileNs === 'translation' && rawKey.includes('.')){
        const [nsHead, ...rest] = rawKey.split('.')
        if (nsHead && rest.length){
          ns = nsHead
          k = rest.join('.')
        }
      }
      const id = `translation.${slugKey(ns)}.${slugKey(k)}`
      tx.createIfNotExists({_id:id, _type:'translation', namespace: ns, key: k})
      tx.patch(id, (p)=>p.setIfMissing({}).set({[lng]: String(v)}))
      count++
      if (count % 500 === 0){
        await tx.commit();
      }
    }
  }

  const res = await tx.commit()
  console.log(`[i18n:push] Upserted ${res.results?.length ?? 0} patches/docs`)
}

main().catch(err=>{console.error(err); process.exit(1)})

#!/usr/bin/env node
import dotenv from 'dotenv'
// Load .env.local first (if present), then default .env
dotenv.config({ path: '.env.local', override: true })
dotenv.config()
import path from 'node:path'
import fs from 'node:fs'
import {createClient} from '@sanity/client'
import {ensureDir, writeJSON, unflatten} from './sanity-i18n-utils.mjs'

const ROOT = path.resolve(process.cwd())
const LOCALES_DIR = path.join(ROOT, 'public', 'locales')

const projectId = process.env.VITE_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID || 'zlmud7gz'
const dataset = process.env.VITE_SANITY_DATASET || process.env.SANITY_DATASET || 'production'
const token = process.env.SANITY_READ_TOKEN || process.env.SANITY_WRITE_TOKEN

if (!token) {
  console.error('[i18n:pull] Missing SANITY_READ_TOKEN (or SANITY_WRITE_TOKEN) in environment')
  process.exit(1)
}

const client = createClient({projectId, dataset, apiVersion: '2025-01-01', token, useCdn: false})

async function main(){
  const query = `*[_type == "translation"]{namespace, key, en, fr}`
  const docs = await client.fetch(query)

  // Build per-language maps { [ns]: { flatKey: value } }
  const byLang = { en: {}, fr: {} }

  for (const doc of docs){
    const {namespace, key, en, fr} = doc
    if (!namespace || !key) continue
    if (!byLang.en[namespace]) byLang.en[namespace] = {}
    if (!byLang.fr[namespace]) byLang.fr[namespace] = {}
    if (typeof en === 'string') byLang.en[namespace][key] = en
    if (typeof fr === 'string') byLang.fr[namespace][key] = fr
  }

  // Write files per language/namespace
  for (const lng of Object.keys(byLang)){
    for (const [ns, flatMap] of Object.entries(byLang[lng])){
      const data = unflatten(flatMap)
      const outDir = path.join(LOCALES_DIR, lng)
      ensureDir(outDir)
      const outFile = path.join(outDir, `${ns}.json`)
      writeJSON(outFile, data)
      console.log(`[i18n:pull] Wrote ${lng}/${ns}.json (${Object.keys(flatMap).length} keys)`)    
    }
  }
}

main().catch(err=>{console.error(err); process.exit(1)})

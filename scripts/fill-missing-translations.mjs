#!/usr/bin/env node
import dotenv from 'dotenv'
dotenv.config({ path: '.env.local', override: true })
dotenv.config()
import {createClient} from '@sanity/client'

const projectId = process.env.VITE_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID || 'zlmud7gz'
const dataset = process.env.VITE_SANITY_DATASET || process.env.SANITY_DATASET || 'production'
const token = process.env.SANITY_WRITE_TOKEN

if (!token) {
  console.error('[fill-missing] Missing SANITY_WRITE_TOKEN')
  process.exit(1)
}

const client = createClient({projectId, dataset, apiVersion: '2025-01-01', token, useCdn: false})

async function main(){
  const query = `*[_type == "translation"]{ _id, namespace, key, en, fr, es, ar }`
  const docs = await client.fetch(query)
  
  const tx = client.transaction()
  let count = 0

  for (const doc of docs){
    const {_id, en, fr, es, ar} = doc
    if (!en) continue // skip if no EN source
    
    const patches = {}
    if (!fr) patches.fr = en
    if (!es) patches.es = en
    if (!ar) patches.ar = en
    
    if (Object.keys(patches).length > 0){
      tx.patch(_id, (p)=>p.set(patches))
      count++
    }
  }

  if (count > 0){
    await tx.commit()
    console.log(`[fill-missing] Filled ${count} docs with EN fallback for missing FR/ES/AR`)
  } else {
    console.log(`[fill-missing] No missing keys found`)
  }
}

main().catch(err=>{console.error(err); process.exit(1)})

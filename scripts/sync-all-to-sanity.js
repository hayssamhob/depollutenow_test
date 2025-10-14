#!/usr/bin/env node

/**
 * SYNC ALL TRANSLATIONS TO SANITY CMS
 * 
 * Pushes all local translation files to Sanity CMS
 * Creates or updates translation documents
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sanityClient from '@sanity/client';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const LOCALES_DIR = path.resolve(__dirname, '../public/locales');
const LANGUAGES = ['en', 'fr', 'es', 'ar'];

// Initialize Sanity client
const client = sanityClient({
  projectId: process.env.VITE_SANITY_PROJECT_ID,
  dataset: process.env.VITE_SANITY_DATASET || 'production',
  token: process.env.SANITY_WRITE_TOKEN,
  apiVersion: '2025-01-01',
  useCdn: false
});

/**
 * Flatten nested object to dot notation
 */
function flatten(obj, prefix = '') {
  const flattened = {};
  
  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}.${key}` : key;
    
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      Object.assign(flattened, flatten(value, newKey));
    } else {
      flattened[newKey] = value;
    }
  }
  
  return flattened;
}

/**
 * Upload translations for a namespace
 */
async function syncNamespace(namespace) {
  console.log(`\n📦 Syncing namespace: ${namespace}`);
  console.log('─────────────────────────────────────────────────────────');
  
  const namespaceData = {};
  
  // Read all language files for this namespace
  for (const lang of LANGUAGES) {
    const filePath = path.join(LOCALES_DIR, lang, `${namespace}.json`);
    
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      namespaceData[lang] = flatten(data);
      console.log(`  ✓ Loaded ${lang}: ${Object.keys(namespaceData[lang]).length} keys`);
    } else {
      console.log(`  ⚠️  Missing ${lang} translation file`);
    }
  }
  
  if (!namespaceData.en) {
    console.log(`  ⚠️  Skipping - no English source`);
    return;
  }
  
  // Get all unique keys from English
  const keys = Object.keys(namespaceData.en);
  
  console.log(`\n  📝 Syncing ${keys.length} translation keys to Sanity...`);
  
  let created = 0;
  let updated = 0;
  let errors = 0;
  
  for (const key of keys) {
    try {
      // Check if translation document exists
      const existingDocs = await client.fetch(
        `*[_type == "translation" && namespace == $namespace && key == $key]`,
        { namespace, key }
      );
      
      const translationDoc = {
        _type: 'translation',
        namespace,
        key,
        en: namespaceData.en[key] || '',
        fr: namespaceData.fr?.[key] || namespaceData.en[key],
        es: namespaceData.es?.[key] || namespaceData.en[key],
        ar: namespaceData.ar?.[key] || namespaceData.en[key]
      };
      
      if (existingDocs.length > 0) {
        // Update existing
        const docId = existingDocs[0]._id;
        await client
          .patch(docId)
          .set(translationDoc)
          .commit();
        updated++;
      } else {
        // Create new
        await client.create({
          ...translationDoc,
          _id: `translation.${namespace}.${key.replace(/\./g, '-')}`
        });
        created++;
      }
      
      if ((created + updated) % 10 === 0) {
        process.stdout.write('.');
      }
      
    } catch (error) {
      console.error(`\n  ❌ Error syncing ${key}:`, error.message);
      errors++;
    }
  }
  
  console.log(`\n  ✓ Created: ${created} | Updated: ${updated} | Errors: ${errors}`);
}

/**
 * Main execution
 */
async function main() {
  console.log('\n🔄 SYNCING ALL TRANSLATIONS TO SANITY CMS');
  console.log('═══════════════════════════════════════════════════════════\n');
  
  // Verify Sanity credentials
  if (!process.env.VITE_SANITY_PROJECT_ID || !process.env.SANITY_WRITE_TOKEN) {
    console.error('❌ Missing Sanity credentials!');
    console.error('   Set VITE_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env');
    process.exit(1);
  }
  
  console.log(`📌 Project: ${process.env.VITE_SANITY_PROJECT_ID}`);
  console.log(`📌 Dataset: ${process.env.VITE_SANITY_DATASET || 'production'}\n`);
  
  // Find all namespaces
  const namespaces = fs.readdirSync(path.join(LOCALES_DIR, 'en'))
    .filter(f => f.endsWith('.json'))
    .map(f => f.replace('.json', ''));
  
  console.log(`Found ${namespaces.length} namespaces to sync\n`);
  
  for (const namespace of namespaces) {
    await syncNamespace(namespace);
  }
  
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('✅ SYNC COMPLETE!');
  console.log('═══════════════════════════════════════════════════════════\n');
  console.log('🎉 All translations are now in Sanity CMS');
  console.log('📱 Changes will be live on next app deployment\n');
}

main().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});

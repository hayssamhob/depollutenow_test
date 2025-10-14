#!/usr/bin/env node

/**
 * Sync translations from Sanity CMS to local JSON files
 * 
 * This script fetches all translations from Sanity CMS and writes them
 * to local JSON files in public/locales/{language}/{namespace}.json
 * 
 * Run with: npm run sync-from-sanity
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildI18nBundles } from '../src/lib/translations.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localesPath = path.join(__dirname, '../public/locales');

// Ensure locales directory exists
if (!fs.existsSync(localesPath)) {
  fs.mkdirSync(localesPath, { recursive: true });
}

/**
 * Write translation bundles to disk
 */
async function syncFromSanity() {
  try {
    console.log('🔄 Fetching translations from Sanity CMS...');
    
    const bundles = await buildI18nBundles();
    
    if (!bundles || Object.keys(bundles).length === 0) {
      console.warn('⚠️  No translations found in Sanity CMS');
      return;
    }
    
    let totalFiles = 0;
    let totalKeys = 0;
    
    // Write each language and namespace to its own file
    for (const [language, namespaces] of Object.entries(bundles)) {
      const langDir = path.join(localesPath, language);
      
      // Ensure language directory exists
      if (!fs.existsSync(langDir)) {
        fs.mkdirSync(langDir, { recursive: true });
      }
      
      for (const [namespace, translations] of Object.entries(namespaces)) {
        const filePath = path.join(langDir, `${namespace}.json`);
        const keyCount = Object.keys(translations).length;
        
        // Write translation file with pretty formatting
        fs.writeFileSync(
          filePath,
          JSON.stringify(translations, null, 2) + '\n',
          'utf8'
        );
        
        console.log(`✅ Wrote ${keyCount} keys to ${language}/${namespace}.json`);
        totalFiles++;
        totalKeys += keyCount;
      }
    }
    
    console.log('\n✨ Sync complete!');
    console.log(`📝 Updated ${totalFiles} files with ${totalKeys} total translation keys`);
    console.log(`🌍 Languages: ${Object.keys(bundles).join(', ')}`);
    
  } catch (error) {
    console.error('❌ Error syncing translations from Sanity:', error);
    if (error.message) {
      console.error('Error message:', error.message);
    }
    if (error.stack) {
      console.error('Stack trace:', error.stack);
    }
    process.exit(1);
  }
}

// Run the sync
syncFromSanity();

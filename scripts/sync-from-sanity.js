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
import { createClient } from '@sanity/client';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localesPath = path.join(__dirname, '../public/locales');

// Ensure locales directory exists
if (!fs.existsSync(localesPath)) {
  fs.mkdirSync(localesPath, { recursive: true });
}

// Create Sanity client
const sanityClient = createClient({
  projectId: 'zlmud7gz',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: true,
});

// Fetch all translation records from Sanity
async function fetchAllTranslations() {
  const query = `*[_type == "translation"]{ _id, namespace, key, en, fr, es, ar }`;
  return sanityClient.fetch(query);
}

// Build i18next resource bundles by language and namespace
async function buildI18nBundles() {
  const docs = await fetchAllTranslations();
  const bundles = {};

  for (const doc of docs) {
    let { namespace, key, en, fr, es, ar } = doc;
    if (!namespace || !key) continue;

    // Normalize legacy 'translation' namespace by splitting 'ns.key'
    if (namespace === 'translation' && key.includes('.')) {
      const [nsHead, ...rest] = key.split('.');
      if (nsHead && rest.length) {
        namespace = nsHead;
        key = rest.join('.');
      }
    }

    // English
    if (en) {
      bundles['en'] ||= {};
      bundles['en'][namespace] ||= {};
      bundles['en'][namespace][key] = en;
    }

    // French
    if (fr) {
      bundles['fr'] ||= {};
      bundles['fr'][namespace] ||= {};
      bundles['fr'][namespace][key] = fr;
    }

    // Spanish
    if (es) {
      bundles['es'] ||= {};
      bundles['es'][namespace] ||= {};
      bundles['es'][namespace][key] = es;
    }

    // Arabic
    if (ar) {
      bundles['ar'] ||= {};
      bundles['ar'][namespace] ||= {};
      bundles['ar'][namespace][key] = ar;
    }
  }

  return bundles;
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
        
        // Read existing file if it exists
        let existingTranslations = {};
        if (fs.existsSync(filePath)) {
          try {
            existingTranslations = JSON.parse(fs.readFileSync(filePath, 'utf8'));
          } catch (error) {
            console.warn(`⚠️  Could not parse existing ${language}/${namespace}.json, will overwrite`);
          }
        }
        
        // Merge: Sanity translations override existing ones
        const mergedTranslations = { ...existingTranslations, ...translations };
        const keyCount = Object.keys(translations).length;
        
        // Write translation file with pretty formatting
        fs.writeFileSync(
          filePath,
          JSON.stringify(mergedTranslations, null, 2) + '\n',
          'utf8'
        );
        
        console.log(`✅ Wrote ${keyCount} keys to ${language}/${namespace}.json (merged with existing)`);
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

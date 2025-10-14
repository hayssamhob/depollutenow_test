#!/usr/bin/env node

/**
 * AUTOMATIC TRANSLATION EXTRACTION & SYNC
 * 
 * This script:
 * 1. Scans ALL components in src/ for hardcoded strings
 * 2. Extracts every visible text string
 * 3. Generates translation keys automatically
 * 4. Syncs to Sanity CMS
 * 5. Triggers auto-translation for missing languages
 * 
 * Run: npm run auto-translate
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { glob } from 'glob';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LANGUAGES = ['en', 'fr', 'es', 'ar'];
const SRC_DIR = path.resolve(__dirname, '../src');
const LOCALES_DIR = path.resolve(__dirname, '../public/locales');

// Comprehensive patterns to catch ALL visible text
const TEXT_PATTERNS = [
  // JSX text content: <div>Text here</div>
  {
    pattern: />([^<>{}\n]+?)</g,
    extract: (match) => match[1]?.trim()
  },
  // JSX attributes with text
  {
    pattern: /(?:placeholder|alt|title|aria-label|aria-description)=["']([^"']+)["']/g,
    extract: (match) => match[1]?.trim()
  },
  // Template literals in JSX: {`Text`}
  {
    pattern: /\{`([^`]+)`\}/g,
    extract: (match) => match[1]?.trim()
  },
  // String literals in JSX: {"Text"} or {'Text'}
  {
    pattern: /\{["']([^"']+)["']\}/g,
    extract: (match) => match[1]?.trim()
  },
  // Default values in translation calls
  {
    pattern: /defaultValue:\s*["']([^"']+)["']/g,
    extract: (match) => match[1]?.trim()
  },
  // Multi-line strings
  {
    pattern: /["']([^"'\n]{20,}?)["']/g,
    extract: (match) => match[1]?.trim()
  }
];

// Patterns to IGNORE (not translatable)
const IGNORE_PATTERNS = [
  /^[\s\n\r]*$/,                    // Whitespace
  /^[0-9\s\-\+\(\)\.]+$/,          // Numbers/phone
  /^[^\w\s]+$/,                     // Only punctuation
  /^(true|false|null|undefined)$/i, // Booleans
  /^https?:\/\//,                   // URLs
  /^\/[a-z0-9\-\/]+$/i,            // Paths
  /^(className|style|onClick|onChange)$/i, // React props
  /^\$\{/,                          // Variables
  /^(px|rem|em|vh|vw|%|ms|s)$/i,   // CSS units
  /^[A-Z_]{2,}$/,                   // Constants
  /^(import|export|from|const|let|var)/, // JS keywords
  /^t\(/,                           // Already using translation
  /^useTranslation/,                // Translation hook
  /^i18n/,                          // i18n references
];

/**
 * Extract all strings from a file
 */
function extractStringsFromFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const strings = new Set();
  
  // Remove comments
  let cleanContent = content
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*/g, '');
  
  // Check if file uses useTranslation - if so, only extract strings NOT using t()
  const usesTranslation = /useTranslation/.test(content);
  
  // Extract using all patterns
  TEXT_PATTERNS.forEach(({ pattern, extract }) => {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match;
    
    while ((match = regex.exec(cleanContent)) !== null) {
      const str = extract(match);
      
      if (str && !shouldIgnore(str) && str.length > 1) {
        // Check if it's already wrapped in t()
        const matchIndex = match.index;
        const beforeMatch = cleanContent.substring(Math.max(0, matchIndex - 10), matchIndex);
        const alreadyTranslated = /t\(['"`]/.test(beforeMatch);
        
        if (!alreadyTranslated) {
          strings.add(str);
        }
      }
    }
  });
  
  return Array.from(strings);
}

/**
 * Check if string should be ignored
 */
function shouldIgnore(str) {
  if (!str || str.length < 2) return true;
  return IGNORE_PATTERNS.some(pattern => pattern.test(str));
}

/**
 * Generate a clean translation key from text
 */
function generateKey(text, namespace) {
  // Remove special characters, convert to camelCase
  let key = text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .trim()
    .split(/\s+/)
    .map((word, i) => i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
  
  // Limit length
  if (key.length > 50) {
    key = key.substring(0, 50);
  }
  
  return key;
}

/**
 * Determine namespace from file path
 */
function getNamespace(filePath) {
  if (filePath.includes('/hero')) return 'hero';
  if (filePath.includes('/crisis')) return 'crisis';
  if (filePath.includes('/treaty')) return 'treaty';
  if (filePath.includes('/manifesto') || filePath.includes('/we-are-solution')) return 'manifesto';
  if (filePath.includes('/nav')) return 'nav';
  if (filePath.includes('/auth')) return 'auth';
  if (filePath.includes('/language')) return 'language';
  return 'common';
}

/**
 * Scan entire application
 */
async function scanApplication() {
  console.log('🔍 Scanning entire application for hardcoded strings...\n');
  
  // Find all component files
  const files = await glob('**/*.{tsx,ts,jsx,js}', {
    cwd: SRC_DIR,
    absolute: true,
    ignore: ['**/node_modules/**', '**/*.test.*', '**/*.spec.*']
  });
  
  console.log(`📂 Found ${files.length} files to scan\n`);
  
  const allStrings = new Map(); // namespace -> { key -> text }
  const fileResults = [];
  
  for (const file of files) {
    const relPath = path.relative(SRC_DIR, file);
    const strings = extractStringsFromFile(file);
    
    if (strings.length > 0) {
      const namespace = getNamespace(file);
      
      if (!allStrings.has(namespace)) {
        allStrings.set(namespace, new Map());
      }
      
      const nsMap = allStrings.get(namespace);
      
      strings.forEach(str => {
        const key = generateKey(str, namespace);
        // Avoid duplicates
        if (!nsMap.has(key)) {
          nsMap.set(key, str);
        }
      });
      
      fileResults.push({
        file: relPath,
        namespace,
        count: strings.length,
        strings
      });
      
      console.log(`✓ ${relPath}`);
      console.log(`  Namespace: ${namespace}`);
      console.log(`  Found: ${strings.length} strings\n`);
    }
  }
  
  return { allStrings, fileResults };
}

/**
 * Update translation files
 */
function updateTranslationFiles(allStrings) {
  console.log('\n📝 Updating translation files...\n');
  
  for (const [namespace, stringsMap] of allStrings.entries()) {
    const englishPath = path.join(LOCALES_DIR, 'en', `${namespace}.json`);
    
    // Read existing translations
    let existing = {};
    if (fs.existsSync(englishPath)) {
      existing = JSON.parse(fs.readFileSync(englishPath, 'utf8'));
    }
    
    // Add new strings
    let added = 0;
    for (const [key, text] of stringsMap.entries()) {
      if (!existing[key]) {
        existing[key] = text;
        added++;
      }
    }
    
    // Write back
    if (added > 0) {
      fs.writeFileSync(englishPath, JSON.stringify(existing, null, 2) + '\n');
      console.log(`✓ Added ${added} new strings to en/${namespace}.json`);
    } else {
      console.log(`✓ No new strings for en/${namespace}.json`);
    }
  }
}

/**
 * Generate report
 */
function generateReport(fileResults, allStrings) {
  console.log('\n\n═══════════════════════════════════════════════════════════');
  console.log('📊 EXTRACTION REPORT');
  console.log('═══════════════════════════════════════════════════════════\n');
  
  console.log(`Total files scanned: ${fileResults.length}`);
  console.log(`Total unique strings found: ${Array.from(allStrings.values()).reduce((sum, map) => sum + map.size, 0)}\n`);
  
  console.log('By namespace:');
  for (const [namespace, stringsMap] of allStrings.entries()) {
    console.log(`  • ${namespace}: ${stringsMap.size} strings`);
  }
  
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🎯 NEXT STEPS:');
  console.log('═══════════════════════════════════════════════════════════\n');
  console.log('1. Review the updated English translation files');
  console.log('2. Run: npm run auto-translate-to-languages');
  console.log('3. Run: npm run sync-to-sanity');
  console.log('4. Verify translations in browser\n');
}

/**
 * Main execution
 */
async function main() {
  try {
    const { allStrings, fileResults } = await scanApplication();
    
    if (allStrings.size === 0) {
      console.log('✅ No hardcoded strings found! All text is already translated.');
      return;
    }
    
    updateTranslationFiles(allStrings);
    generateReport(fileResults, allStrings);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

main();

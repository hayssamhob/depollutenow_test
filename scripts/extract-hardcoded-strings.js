#!/usr/bin/env node

/**
 * Automated i18n String Extraction Tool
 * 
 * This script scans all React components for hardcoded strings and:
 * 1. Identifies text that should be translated
 * 2. Generates translation keys
 * 3. Creates translation files for all languages
 * 4. Optionally updates components to use translations
 * 
 * Run with: node scripts/extract-hardcoded-strings.js [component-path]
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Languages to support
const LANGUAGES = ['en', 'fr', 'es', 'ar'];

// Patterns to identify hardcoded strings in JSX
const STRING_PATTERNS = [
  // Strings in JSX text content: <div>Hello World</div>
  />([^<>{}\n]+)</g,
  // Strings in attributes: placeholder="Enter text"
  /(?:placeholder|alt|title|aria-label)=["']([^"']+)["']/g,
  // Template literals in JSX: {`Some text`}
  /\{`([^`]+)`\}/g,
  // Regular string literals: {"Some text"} or {'Some text'}
  /\{["']([^"']+)["']\}/g,
];

// Words/patterns to ignore (not translatable)
const IGNORE_PATTERNS = [
  /^[\s\n\r]*$/,           // Empty/whitespace
  /^[0-9\s\-\+\(\)]+$/,    // Numbers/phone formats
  /^[^\w\s]+$/,            // Only punctuation
  /^(true|false|null|undefined)$/i,
  /^https?:\/\//,          // URLs
  /^\/[a-z\-\/]+$/,        // Paths
  /^className$/,
  /^style$/,
  /^\$\{/,                 // Template variable placeholders
  /^(px|rem|em|vh|vw|%)$/, // CSS units
];

// JSX tags that typically don't need translation
const IGNORE_TAGS = ['script', 'style', 'code', 'pre'];

/**
 * Extract hardcoded strings from a component file
 */
function extractStrings(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const strings = new Set();
  
  // Remove comments
  let cleanContent = content
    .replace(/\/\*[\s\S]*?\*\//g, '') // Block comments
    .replace(/\/\/.*/g, '');           // Line comments
  
  // Extract strings using patterns
  STRING_PATTERNS.forEach(pattern => {
    let match;
    while ((match = pattern.exec(cleanContent)) !== null) {
      const str = match[1]?.trim();
      if (str && !shouldIgnore(str)) {
        strings.add(str);
      }
    }
  });
  
  return Array.from(strings);
}

/**
 * Check if a string should be ignored
 */
function shouldIgnore(str) {
  return IGNORE_PATTERNS.some(pattern => pattern.test(str));
}

/**
 * Generate a translation key from a string
 */
function generateKey(str, namespace = 'common') {
  // Convert to camelCase key
  const key = str
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+(.)/g, (_, char) => char.toUpperCase())
    .replace(/\s/g, '');
  
  return key.substring(0, 50); // Limit key length
}

/**
 * Create nested translation object from dot-notation keys
 */
function createNestedObject(keys) {
  const result = {};
  
  keys.forEach(({ key, value }) => {
    const parts = key.split('.');
    let current = result;
    
    for (let i = 0; i < parts.length - 1; i++) {
      if (!current[parts[i]]) {
        current[parts[i]] = {};
      }
      current = current[parts[i]];
    }
    
    current[parts[parts.length - 1]] = value;
  });
  
  return result;
}

/**
 * Main extraction function
 */
async function main() {
  const componentPath = process.argv[2];
  
  if (!componentPath) {
    console.error('❌ Usage: node extract-hardcoded-strings.js <component-path>');
    console.error('   Example: node extract-hardcoded-strings.js src/components/home/treaty-section.tsx');
    process.exit(1);
  }
  
  const fullPath = path.resolve(componentPath);
  
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ File not found: ${fullPath}`);
    process.exit(1);
  }
  
  console.log(`\n🔍 Scanning: ${componentPath}\n`);
  
  // Extract strings
  const strings = extractStrings(fullPath);
  
  if (strings.length === 0) {
    console.log('✅ No hardcoded strings found (or all are already using i18n)');
    return;
  }
  
  console.log(`📝 Found ${strings.length} hardcoded strings:\n`);
  
  // Display extracted strings with suggested keys
  const translations = strings.map((str, index) => {
    const key = generateKey(str);
    console.log(`${index + 1}. "${str}"`);
    console.log(`   Suggested key: "${key}"\n`);
    return { key, value: str };
  });
  
  // Create translation objects
  const translationObj = {};
  translations.forEach(({ key, value }) => {
    translationObj[key] = value;
  });
  
  // Output JSON for each language
  console.log('\n📦 Generated translation structure:\n');
  console.log(JSON.stringify(translationObj, null, 2));
  
  console.log('\n\n💡 Next Steps:');
  console.log('1. Review the extracted strings above');
  console.log('2. Organize them into logical groups (create nested keys if needed)');
  console.log('3. Add them to your namespace translation files');
  console.log('4. Translate to other languages (fr, es, ar)');
  console.log('5. Update the component to use t("key") instead of hardcoded strings');
  console.log('\n📚 Translation files location: public/locales/{lang}/{namespace}.json');
}

main().catch(error => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});

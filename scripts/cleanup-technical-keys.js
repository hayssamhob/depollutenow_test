const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Patterns to identify technical keys that shouldn't be translated
function isTechnicalKey(key, value) {
  // Skip if it's a file path
  if (value.includes('/') || value.includes('\\')) return true;
  
  // Skip if it's a component import path
  if (value.startsWith('@/') || value.startsWith('./') || value.startsWith('../')) return true;
  
  // Skip if it's all lowercase with no spaces (likely CSS class or technical key)
  if (value === value.toLowerCase() && !value.includes(' ')) return true;
  
  // Skip if it contains special characters suggesting it's code
  if (value.includes('::') || value.includes('->') || value.includes('=>')) return true;
  
  // Skip if it's just numbers or symbols
  if (/^[\d\s\-_]+$/.test(value)) return true;
  
  // Skip if it looks like a CSS selector or technical identifier (camelCase)
  if (/^[a-z]+[A-Z]/.test(value)) return true;
  
  // Skip if the key itself suggests it's technical
  if (key.includes('component') && key.includes('ui')) return true;
  
  return false;
}

function cleanTranslationFile(filePath) {
  console.log(`\nProcessing: ${filePath}`);
  
  let content = fs.readFileSync(filePath, 'utf8');
  let translations = JSON.parse(content);
  
  let removedCount = 0;
  let cleaned = {};
  
  function cleanObject(obj, currentKey = '') {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = currentKey ? `${currentKey}.${key}` : key;
      
      if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
        const cleanedNested = cleanObject(value, fullKey);
        if (Object.keys(cleanedNested).length > 0) {
          cleaned[key] = cleanedNested;
        }
      } else if (typeof value === 'string') {
        if (!isTechnicalKey(fullKey, value)) {
          cleaned[key] = value;
        } else {
          removedCount++;
          console.log(`  ❌ Removed: ${fullKey} = "${value}"`);
        }
      }
    }
    
    return cleaned;
  }
  
  cleaned = {};
  cleanObject(translations);
  
  if (removedCount > 0) {
    fs.writeFileSync(filePath, JSON.stringify(cleaned, null, 2) + '\n');
    console.log(`  ✅ Cleaned ${removedCount} technical keys`);
  } else {
    console.log(`  ✨ No technical keys found`);
  }
  
  return removedCount;
}

function run() {
  console.log('🧹 Cleaning up technical translation keys...\n');
  
  const languages = ['en', 'fr', 'es', 'ar'];
  let totalRemoved = 0;
  
  for (const lang of languages) {
    const localeDir = path.join(__dirname, '../public/locales', lang);
    
    if (!fs.existsSync(localeDir)) {
      console.log(`⚠️  Directory not found: ${localeDir}`);
      continue;
    }
    
    const files = glob.sync(`${localeDir}/*.json`);
    
    console.log(`\n📁 Processing ${lang.toUpperCase()} translations (${files.length} files):`);
    
    for (const file of files) {
      totalRemoved += cleanTranslationFile(file);
    }
  }
  
  console.log(`\n✅ Done! Removed ${totalRemoved} technical keys in total.`);
  console.log('\n💡 Next steps:');
  console.log('   1. Review the cleaned files');
  console.log('   2. Run: npm run i18n:sync-to-sanity');
  console.log('   3. Test your app\n');
}

run();

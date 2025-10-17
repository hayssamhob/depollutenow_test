const { processComponent } = require('./i18n/analyze-components');
const glob = require('glob');
const path = require('path');
const fs = require('fs');
const { promisify } = require('util');
const exec = promisify(require('child_process').exec);

async function run() {
  console.log('🔍 Scanning components for text...\n');
  
  const files = glob.sync('src/**/*.{js,jsx,ts,tsx}');
  const allChanges = [];
  
  for (const file of files) {
    try {
      const changes = processComponent(file);
      if (changes.length > 0) {
        console.log(`✅ Processed ${file}: ${changes.length} text nodes`);
        allChanges.push(...changes);
      }
    } catch (error) {
      console.error(`❌ Error processing ${file}:`, error.message);
    }
  }
  
  if (allChanges.length === 0) {
    console.log('✨ No changes needed!\n');
    return;
  }
  
  console.log(`\n📝 Found ${allChanges.length} text nodes to translate\n`);
  
  const translations = {};
  
  allChanges.forEach(({ key, defaultValue }) => {
    const namespace = 'common';
    if (!translations[namespace]) {
      translations[namespace] = {};
    }
    
    const keys = key.split('.');
    let current = translations[namespace];
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = defaultValue;
  });
  
  console.log('📝 Updating local translation files...\n');
  
  const languages = ['en', 'fr', 'es', 'ar'];
  
  for (const [namespace, keys] of Object.entries(translations)) {
    for (const lang of languages) {
      const dirPath = path.join('public', 'locales', lang);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
      
      const filePath = path.join(dirPath, `${namespace}.json`);
      let existing = {};
      
      if (fs.existsSync(filePath)) {
        try {
          existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        } catch (error) {
          console.warn(`⚠️  Could not parse ${filePath}, will overwrite`);
        }
      }
      
      function deepMerge(target, source) {
        for (const key in source) {
          if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
            target[key] = deepMerge(target[key] || {}, source[key]);
          } else {
            if (lang === 'en') {
              target[key] = source[key];
            } else if (!target[key]) {
              target[key] = lang === 'ar' ? `(AR) ${source[key]}` : `(${lang.toUpperCase()}) ${source[key]}`;
            }
          }
        }
        return target;
      }
      
      const updated = deepMerge(existing, keys);
      fs.writeFileSync(filePath, JSON.stringify(updated, null, 2) + '\n');
      console.log(`   ✅ Updated ${lang}/${namespace}.json`);
    }
  }
  
  const report = {
    timestamp: new Date().toISOString(),
    filesProcessed: [...new Set(allChanges.map(c => c.file))].length,
    newTranslations: allChanges.length,
    changesByFile: allChanges.reduce((acc, { file, key }) => {
      if (!acc[file]) acc[file] = [];
      acc[file].push(key);
      return acc;
    }, {})
  };
  
  fs.writeFileSync('i18n-report.json', JSON.stringify(report, null, 2));
  console.log('\n📊 Report saved to i18n-report.json');
  console.log(`✨ Done! Processed ${allChanges.length} text nodes across ${Object.keys(report.changesByFile).length} files.\n`);
}

run().catch(console.error);

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localesPath = path.join(__dirname, '../public/locales');

// Get all language directories
const languages = fs.readdirSync(localesPath).filter(file => 
  fs.statSync(path.join(localesPath, file)).isDirectory()
);

// Read source language (English) as the base
const sourceLang = 'en';
const sourcePath = path.join(localesPath, sourceLang, 'translation.json');
const sourceKeys = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));

// Helper function to sync translations
function syncTranslations(targetLang) {
  if (targetLang === sourceLang) return;
  
  const targetPath = path.join(localesPath, targetLang, 'translation.json');
  let targetContent = {};
  
  try {
    targetContent = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
  } catch (e) {
    console.log(`Creating new translation file for ${targetLang}`);
  }
  
  // Deep merge function to preserve existing translations
  function deepMerge(source, target = {}) {
    Object.keys(source).forEach(key => {
      if (typeof source[key] === 'object' && source[key] !== null) {
        if (!target[key]) target[key] = {};
        target[key] = deepMerge(source[key], target[key]);
      } else if (!(key in target)) {
        // Only add missing keys, don't overwrite existing translations
        target[key] = '';
      }
    });
    return target;
  }
  
  const syncedContent = deepMerge(sourceKeys, targetContent);

  // Force-sync numerics for crisis stats values from EN
  try {
    const srcStats = sourceKeys?.crisis?.stats || {};
    const tgtStats = (syncedContent.crisis = syncedContent.crisis || {}, syncedContent.crisis.stats = syncedContent.crisis.stats || {}, syncedContent.crisis.stats);
    Object.keys(srcStats).forEach((k) => {
      const srcVal = srcStats[k]?.value;
      if (typeof srcVal === 'string') {
        tgtStats[k] = tgtStats[k] || {};
        // Overwrite the numeric value to keep parity with EN
        tgtStats[k].value = srcVal;
      }
    });
  } catch (e) {
    console.warn(`Warning: failed to force-sync crisis stats for ${targetLang}:`, e.message);
  }
  
  // Write back to file
  fs.writeFileSync(
    targetPath,
    JSON.stringify(syncedContent, null, 2) + '\n',
    'utf8'
  );
  
  console.log(`Synced ${targetLang} with ${sourceLang}`);
}

// Sync all languages
try {
  languages.forEach(lang => syncTranslations(lang));
  console.log('Translation sync complete!');
} catch (error) {
  console.error('Error syncing translations:', error);
  process.exit(1);
}

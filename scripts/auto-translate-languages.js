#!/usr/bin/env node

/**
 * AUTOMATIC LANGUAGE TRANSLATION
 * 
 * Takes English translations and automatically translates to:
 * - French (fr)
 * - Spanish (es)
 * - Arabic (ar)
 * 
 * Uses multiple translation strategies:
 * 1. Existing translations (preserve manual translations)
 * 2. AI translation via OpenAI (if API key available)
 * 3. Fallback to English with [NEEDS TRANSLATION] marker
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { glob } from 'glob';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOCALES_DIR = path.resolve(__dirname, '../public/locales');
const LANGUAGES = {
  fr: 'French',
  es: 'Spanish',
  ar: 'Arabic'
};

/**
 * Simple translation mappings for common terms
 * This ensures consistency across the app
 */
const TERM_GLOSSARY = {
  fr: {
    'Depollute Now': 'Depollute Now',
    'Plastic Neutrality Package': 'Forfait de Neutralité Plastique',
    'PNP': 'PNP',
    'Civil Society': 'Société Civile',
    'Corporate Social Responsibility': 'Responsabilité Sociétale des Entreprises',
    'CSR': 'RSE',
    'Treaty': 'Traité',
    'Wealth': 'Richesse',
    'Solution': 'Solution'
  },
  es: {
    'Depollute Now': 'Depollute Now',
    'Plastic Neutrality Package': 'Paquete de Neutralidad de Plástico',
    'PNP': 'PNP',
    'Civil Society': 'Sociedad Civil',
    'Corporate Social Responsibility': 'Responsabilidad Social Corporativa',
    'CSR': 'RSC',
    'Treaty': 'Tratado',
    'Wealth': 'Riqueza',
    'Solution': 'Solución'
  },
  ar: {
    'Depollute Now': 'Depollute Now',
    'Plastic Neutrality Package': 'باقة حياد بلاستيكي',
    'PNP': 'PNP',
    'Civil Society': 'المجتمع المدني',
    'Corporate Social Responsibility': 'المسؤولية الاجتماعية للشركات',
    'CSR': 'المسؤولية الاجتماعية',
    'Treaty': 'معاهدة',
    'Wealth': 'ثروة',
    'Solution': 'الحل'
  }
};

/**
 * Apply glossary terms to ensure consistency
 */
function applyGlossary(text, targetLang) {
  if (!text || typeof text !== 'string') return text;
  
  const glossary = TERM_GLOSSARY[targetLang] || {};
  let result = text;
  
  for (const [english, translation] of Object.entries(glossary)) {
    const regex = new RegExp(`\\b${english}\\b`, 'gi');
    result = result.replace(regex, translation);
  }
  
  return result;
}

/**
 * Translate text using OpenAI (if available)
 * Falls back to marked English if not available
 */
async function translateWithAI(text, targetLang, namespace) {
  // Check if OpenAI API key is available
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    console.log(`  ⚠️  No OpenAI API key - marking for manual translation`);
    return `[TRANSLATE] ${text}`;
  }
  
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are a professional translator specializing in environmental and sustainability content. Translate the following text to ${LANGUAGES[targetLang]}. Maintain the tone, technical terms, and formatting. Return ONLY the translation, no explanations.`
          },
          {
            role: 'user',
            content: text
          }
        ],
        temperature: 0.3
      })
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const data = await response.json();
    const translation = data.choices[0]?.message?.content?.trim();
    
    if (!translation) {
      throw new Error('Empty translation received');
    }
    
    // Apply glossary for consistency
    return applyGlossary(translation, targetLang);
    
  } catch (error) {
    console.log(`  ⚠️  AI translation failed: ${error.message}`);
    return `[TRANSLATE] ${text}`;
  }
}

/**
 * Recursively translate object structure
 */
async function translateObject(obj, targetLang, namespace, path = '') {
  if (typeof obj === 'string') {
    // Translate this string
    return await translateWithAI(obj, targetLang, namespace);
  }
  
  if (Array.isArray(obj)) {
    // Translate each array item
    const translated = [];
    for (let i = 0; i < obj.length; i++) {
      translated.push(await translateObject(obj[i], targetLang, namespace, `${path}[${i}]`));
    }
    return translated;
  }
  
  if (typeof obj === 'object' && obj !== null) {
    // Translate each property
    const translated = {};
    for (const [key, value] of Object.entries(obj)) {
      translated[key] = await translateObject(value, targetLang, namespace, `${path}.${key}`);
    }
    return translated;
  }
  
  return obj;
}

/**
 * Translate a namespace file to target language
 */
async function translateNamespace(namespace, targetLang) {
  const englishPath = path.join(LOCALES_DIR, 'en', `${namespace}.json`);
  const targetPath = path.join(LOCALES_DIR, targetLang, `${namespace}.json`);
  
  if (!fs.existsSync(englishPath)) {
    console.log(`  ⚠️  English file not found: ${englishPath}`);
    return;
  }
  
  // Read English source
  const englishData = JSON.parse(fs.readFileSync(englishPath, 'utf8'));
  
  // Read existing target (to preserve manual translations)
  let targetData = {};
  if (fs.existsSync(targetPath)) {
    targetData = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
  }
  
  // Merge: keep existing translations, add new ones
  const merged = await mergeTranslations(englishData, targetData, targetLang, namespace);
  
  // Write result
  fs.writeFileSync(targetPath, JSON.stringify(merged, null, 2) + '\n');
  
  return merged;
}

/**
 * Merge English source with existing translations
 * Only translate missing keys
 */
async function mergeTranslations(englishData, existingData, targetLang, namespace) {
  const result = {};
  
  for (const [key, value] of Object.entries(englishData)) {
    if (existingData[key] !== undefined && !existingData[key].includes('[TRANSLATE]')) {
      // Use existing translation
      result[key] = existingData[key];
      console.log(`    ✓ ${key} (using existing translation)`);
    } else if (typeof value === 'string') {
      // Translate string
      console.log(`    🔄 ${key} (translating...)`);
      result[key] = await translateWithAI(value, targetLang, namespace);
    } else if (typeof value === 'object') {
      // Recursively translate nested object
      result[key] = await mergeTranslations(
        value,
        existingData[key] || {},
        targetLang,
        namespace
      );
    } else {
      result[key] = value;
    }
  }
  
  return result;
}

/**
 * Main execution
 */
async function main() {
  console.log('🌍 AUTO-TRANSLATION STARTING...\n');
  console.log('═══════════════════════════════════════════════════════════\n');
  
  // Find all English namespace files
  const englishFiles = fs.readdirSync(path.join(LOCALES_DIR, 'en'))
    .filter(f => f.endsWith('.json'))
    .map(f => f.replace('.json', ''));
  
  console.log(`Found ${englishFiles.length} namespaces to translate:\n`);
  
  for (const namespace of englishFiles) {
    console.log(`\n📦 Namespace: ${namespace}`);
    console.log('─────────────────────────────────────────────────────────\n');
    
    for (const [langCode, langName] of Object.entries(LANGUAGES)) {
      console.log(`  → ${langName} (${langCode})`);
      
      try {
        await translateNamespace(namespace, langCode);
        console.log(`  ✓ ${langName} translation complete\n`);
      } catch (error) {
        console.error(`  ❌ ${langName} translation failed:`, error.message);
      }
    }
  }
  
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('✅ AUTO-TRANSLATION COMPLETE!');
  console.log('═══════════════════════════════════════════════════════════\n');
  console.log('📌 Next steps:');
  console.log('1. Review translations in public/locales/');
  console.log('2. Search for [TRANSLATE] markers and provide manual translations');
  console.log('3. Run: npm run sync-to-sanity (to push to CMS)');
  console.log('4. Test in browser\n');
}

main().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});

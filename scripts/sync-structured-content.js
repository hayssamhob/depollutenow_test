#!/usr/bin/env node

/**
 * Sync Structured Content to i18n JSON files
 * 
 * This script:
 * 1. Fetches structured content from new Sanity schemas
 * 2. Flattens it back to namespace.key format
 * 3. Updates local JSON files for i18n compatibility
 * 4. Ensures website continues to work without breaking changes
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

// Create Sanity client
const sanityClient = createClient({
  projectId: 'zlmud7gz',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: true
});

const languages = ['en', 'fr', 'es', 'ar'];

// Helper to flatten nested object to dot notation
function flattenObject(obj, prefix = '') {
  const result = {};
  
  for (const [key, value] of Object.entries(obj || {})) {
    const newKey = prefix ? `${prefix}.${key}` : key;
    
    if (value && typeof value === 'object') {
      // Check if it's a locale object (has language keys)
      const hasLanguageKeys = languages.some(lang => lang in value);
      
      if (hasLanguageKeys) {
        // It's a locale object, store it directly
        result[newKey] = value;
      } else {
        // It's a nested object, recurse
        Object.assign(result, flattenObject(value, newKey));
      }
    } else {
      result[newKey] = value;
    }
  }
  
  return result;
}

// Fetch and flatten hero section
async function fetchHeroTranslations() {
  const data = await sanityClient.fetch(`
    *[_type == "heroSection" && _id == "heroSection"][0]{
      title,
      "minds": subtitles.line1,
      "bodies": subtitles.line2,
      "planet": subtitles.line3,
      "now": callToAction,
      "joinMovement": primaryButton.text,
      "learnMore": secondaryButton.text
    }
  `);
  
  return flattenObject(data);
}

// Fetch and flatten crisis stats
async function fetchCrisisStatsTranslations() {
  const data = await sanityClient.fetch(`
    *[_type == "crisisStatsSection" && _id == "crisisStatsSection"][0]{
      title,
      is,
      big,
      description,
      numbersTitle,
      source,
      stats
    }
  `);
  
  const flattened = {
    title: data.title,
    is: data.is,
    big: data.big,
    description: data.description,
    numbersTitle: data.numbersTitle,
    source: data.source
  };
  
  // Add stats
  if (data.stats) {
    data.stats.forEach(stat => {
      flattened[`stats.${stat.key}.value`] = stat.value;
      flattened[`stats.${stat.key}.label`] = stat.label;
    });
  }
  
  return flattened;
}

// Fetch and flatten presentation section
async function fetchPresentationTranslations() {
  const data = await sanityClient.fetch(`
    *[_type == "presentationSection" && _id == "presentationSection"][0]{
      title,
      description,
      viewAll,
      "whatsappTitle": whatsappCta.title,
      "whatsappSubtitle": whatsappCta.subtitle,
      "whatsappButton": whatsappCta.button
    }
  `);
  
  return flattenObject(data);
}

// Fetch and flatten site settings for nav
async function fetchNavTranslations() {
  const data = await sanityClient.fetch(`
    *[_type == "siteSettings" && _id == "siteSettings"][0]{
      "home": navHome,
      "about": navAbout,
      "treaty": navTreaty,
      "dashboard": navDashboard,
      "signIn": navSignIn,
      "signOut": navSignOut
    }
  `);
  
  return flattenObject(data);
}

// Fetch and flatten features section
async function fetchFeaturesTranslations() {
  const data = await sanityClient.fetch(`
    *[_type == "featuresSection" && _id == "featuresSection"][0]{
      title,
      subtitle,
      features
    }
  `);
  
  const flattened = {
    title: data?.title,
    subtitle: data?.subtitle
  };
  
  // Add features
  if (data?.features) {
    data.features.forEach((feature, index) => {
      flattened[`features.${index}.title`] = feature.title;
      flattened[`features.${index}.description`] = feature.description;
    });
  }
  
  return flattened;
}

// Fetch and flatten CTA section
async function fetchCTATranslations() {
  const data = await sanityClient.fetch(`
    *[_type == "ctaSection" && _id == "ctaSection"][0]{
      title,
      buttonText
    }
  `);
  
  return flattenObject(data);
}

// Write translations to JSON files
function writeTranslations(namespace, translations) {
  const byLanguage = {};
  
  // Group by language
  for (const [key, localeObj] of Object.entries(translations)) {
    if (localeObj && typeof localeObj === 'object') {
      for (const lang of languages) {
        if (localeObj[lang]) {
          if (!byLanguage[lang]) byLanguage[lang] = {};
          byLanguage[lang][key] = localeObj[lang];
        }
      }
    }
  }
  
  // Write files
  for (const [lang, content] of Object.entries(byLanguage)) {
    const langDir = path.join(localesPath, lang);
    if (!fs.existsSync(langDir)) {
      fs.mkdirSync(langDir, { recursive: true });
    }
    
    const filePath = path.join(langDir, `${namespace}.json`);
    
    // Read existing to merge
    let existing = {};
    if (fs.existsSync(filePath)) {
      try {
        existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      } catch (error) {
        console.warn(`Could not parse existing ${lang}/${namespace}.json`);
      }
    }
    
    // Merge (Sanity content takes precedence)
    const merged = { ...existing, ...content };
    
    // Write
    fs.writeFileSync(
      filePath,
      JSON.stringify(merged, null, 2) + '\n',
      'utf8'
    );
    
    console.log(`✓ Updated ${lang}/${namespace}.json (${Object.keys(content).length} keys)`);
  }
}

async function main() {
  console.log('🔄 Syncing structured content from Sanity...\n');
  
  try {
    // Fetch and write each section
    console.log('📥 Fetching hero section...');
    const hero = await fetchHeroTranslations();
    writeTranslations('hero', hero);
    
    console.log('\n📥 Fetching crisis stats...');
    const crisis = await fetchCrisisStatsTranslations();
    writeTranslations('crisis', crisis);
    
    console.log('\n📥 Fetching presentation section...');
    const presentation = await fetchPresentationTranslations();
    writeTranslations('presentation', presentation);
    
    console.log('\n📥 Fetching navigation...');
    const nav = await fetchNavTranslations();
    writeTranslations('nav', nav);
    
    console.log('\n📥 Fetching features section...');
    const features = await fetchFeaturesTranslations();
    writeTranslations('features', features);
    
    console.log('\n📥 Fetching CTA section...');
    const cta = await fetchCTATranslations();
    writeTranslations('cta', cta);
    
    console.log('\n✨ Sync completed successfully!');
    console.log('\n📋 All i18n files updated with latest Sanity content');
    console.log('   Website will now use the new structured content');
    
  } catch (error) {
    console.error('\n❌ Sync failed:', error);
    if (error.response) {
      console.error('Response:', await error.response.text());
    }
    process.exit(1);
  }
}

main();

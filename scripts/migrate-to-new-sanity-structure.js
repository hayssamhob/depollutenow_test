#!/usr/bin/env node

/**
 * Migration Script: Legacy Translations → New Sanity Structure
 * 
 * This script:
 * 1. Fetches all legacy flat translations from Sanity
 * 2. Groups them by section (hero, crisis, treaty, etc.)
 * 3. Creates properly structured documents in new schemas
 * 4. Preserves all existing content
 * 5. Does NOT delete legacy translations (safe migration)
 */

import { createClient } from '@sanity/client';
import dotenv from 'dotenv';

dotenv.config();

// Create Sanity client with write token
const sanityClient = createClient({
  projectId: 'zlmud7gz',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN
});

// Helper to build locale object from translations
function buildLocaleObject(translations, key, languages = ['en', 'fr', 'es', 'ar']) {
  const result = {};
  for (const lang of languages) {
    const translation = translations.find(t => t.namespace && t.key === key);
    if (translation && translation[lang]) {
      result[lang] = translation[lang];
    }
  }
  return Object.keys(result).length > 0 ? result : null;
}

// Helper to get translation by key
function getTranslation(translations, namespace, key) {
  return translations.find(t => t.namespace === namespace && t.key === key);
}

// Helper to create or update document
async function upsertDocument(docType, docId, data) {
  try {
    const existing = await sanityClient.fetch(`*[_type == $docType && _id == $docId][0]`, {
      docType,
      docId
    });

    if (existing) {
      console.log(`  ✓ Updating ${docType}...`);
      await sanityClient.patch(docId).set(data).commit();
    } else {
      console.log(`  ✓ Creating ${docType}...`);
      await sanityClient.create({
        _type: docType,
        _id: docId,
        ...data
      });
    }
    return true;
  } catch (error) {
    console.error(`  ✗ Error with ${docType}:`, error.message);
    return false;
  }
}

async function migrateHeroSection(translations) {
  console.log('\n🎯 Migrating Hero Section...');
  
  const data = {
    title: buildLocaleObject(translations, 'title'),
    subtitles: {
      line1: buildLocaleObject(translations, 'minds'),
      line2: buildLocaleObject(translations, 'bodies'),
      line3: buildLocaleObject(translations, 'planet')
    },
    callToAction: buildLocaleObject(translations, 'now'),
    primaryButton: {
      text: buildLocaleObject(translations, 'joinMovement'),
      link: '/auth?mode=register'
    },
    secondaryButton: {
      text: buildLocaleObject(translations, 'learnMore'),
      link: '#learn-more'
    }
  };

  await upsertDocument('heroSection', 'heroSection', data);
}

async function migrateCrisisStatsSection(translations) {
  console.log('\n📊 Migrating Crisis Statistics Section...');
  
  const stats = [
    { key: 'production', icon: 'Factory', sourceUrl: 'https://www.unep.org/plastic-pollution' },
    { key: 'recycling', icon: 'Recycle', sourceUrl: 'https://www.science.org/doi/10.1126/science.1252114' },
    { key: 'oceans', icon: 'Waves', sourceUrl: 'https://www.iucn.org/resources/issues-brief/marine-plastic-pollution' },
    { key: 'fish', icon: 'Fish', sourceUrl: 'https://www3.weforum.org/docs/WEF_The_New_Plastics_Economy.pdf' },
    { key: 'microplastics', icon: 'Scale', sourceUrl: 'https://www.nature.com/articles/s41598-019-44117-2' },
    { key: 'bags', icon: 'Timer', sourceUrl: 'https://www.un.org/sustainabledevelopment/blog/2019/06/plastic-bags' },
    { key: 'annual', icon: 'ShoppingBag', sourceUrl: 'https://www.worldbank.org/en/news/feature/2019/03/06/convening-for-action-making-the-case-for-zero-plastic-waste' },
    { key: 'marine', icon: 'Droplets', sourceUrl: 'https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-pollution' },
    { key: 'temperature', icon: 'Thermometer', sourceUrl: 'https://www.ciel.org/plasticandclimate/' }
  ];

  const mappedStats = stats.map(stat => ({
    _key: stat.key,
    key: stat.key,
    value: buildLocaleObject(translations, `stats.${stat.key}.value`),
    label: buildLocaleObject(translations, `stats.${stat.key}.label`),
    icon: stat.icon,
    sourceUrl: stat.sourceUrl
  })).filter(s => s.value);

  const data = {
    title: buildLocaleObject(translations, 'title'),
    is: buildLocaleObject(translations, 'is'),
    big: buildLocaleObject(translations, 'big'),
    description: buildLocaleObject(translations, 'description'),
    numbersTitle: buildLocaleObject(translations, 'numbersTitle'),
    source: buildLocaleObject(translations, 'source'),
    stats: mappedStats
  };

  await upsertDocument('crisisStatsSection', 'crisisStatsSection', data);
}

async function migratePresentationSection(translations) {
  console.log('\n📅 Migrating Presentation & Events Section...');
  
  const data = {
    title: buildLocaleObject(translations, 'title'),
    description: buildLocaleObject(translations, 'description'),
    viewAll: buildLocaleObject(translations, 'viewAll'),
    whatsappCta: {
      title: buildLocaleObject(translations, 'whatsapp.title'),
      subtitle: buildLocaleObject(translations, 'whatsapp.subtitle'),
      button: buildLocaleObject(translations, 'whatsapp.button'),
      phoneNumber: '212605625519',
      defaultMessage: { en: 'Hi Depollute Now! I am interested and would love to chat about the project.' }
    }
  };

  await upsertDocument('presentationSection', 'presentationSection', data);
}

async function migrateSiteSettings(translations) {
  console.log('\n⚙️ Migrating Site Settings...');
  
  const data = {
    // Navigation
    navHome: buildLocaleObject(translations, 'home'),
    navAbout: buildLocaleObject(translations, 'about'),
    navTreaty: buildLocaleObject(translations, 'treaty'),
    navDashboard: buildLocaleObject(translations, 'dashboard'),
    navSignIn: buildLocaleObject(translations, 'signIn'),
    navSignOut: buildLocaleObject(translations, 'signOut'),
    
    // Buttons
    buttonJoin: buildLocaleObject(translations, 'joinMovement'),
    buttonLearnMore: buildLocaleObject(translations, 'learnMore'),
    buttonSubmit: buildLocaleObject(translations, 'submit'),
    buttonCancel: buildLocaleObject(translations, 'cancel'),
    buttonSave: buildLocaleObject(translations, 'save'),
    
    // Auth
    authSignIn: buildLocaleObject(translations, 'signIn'),
    authSignUp: buildLocaleObject(translations, 'signUp'),
    authEmail: buildLocaleObject(translations, 'email'),
    authPassword: buildLocaleObject(translations, 'password'),
    
    // Common
    commonLoading: buildLocaleObject(translations, 'loading'),
    commonError: buildLocaleObject(translations, 'error'),
    commonSuccess: buildLocaleObject(translations, 'success'),
    commonReadMore: buildLocaleObject(translations, 'readMore')
  };

  await upsertDocument('siteSettings', 'siteSettings', data);
}

async function main() {
  console.log('🚀 Starting migration to new Sanity structure...\n');
  
  if (!process.env.SANITY_WRITE_TOKEN) {
    console.error('❌ Error: SANITY_WRITE_TOKEN environment variable not set');
    console.log('   Get your token from: https://sanity.io/manage');
    process.exit(1);
  }

  try {
    // Fetch all legacy translations
    console.log('📥 Fetching legacy translations from Sanity...');
    const translations = await sanityClient.fetch(
      `*[_type == "translation"]{ _id, namespace, key, en, fr, es, ar }`
    );
    
    console.log(`✓ Found ${translations.length} legacy translations`);

    // Group by namespace
    const byNamespace = {};
    translations.forEach(t => {
      if (t.namespace) {
        if (!byNamespace[t.namespace]) {
          byNamespace[t.namespace] = [];
        }
        byNamespace[t.namespace].push(t);
      }
    });

    console.log(`✓ Grouped into ${Object.keys(byNamespace).length} namespaces:`, Object.keys(byNamespace).join(', '));

    // Migrate each section
    if (byNamespace.hero) {
      await migrateHeroSection(byNamespace.hero);
    }

    if (byNamespace.crisis) {
      await migrateCrisisStatsSection(byNamespace.crisis);
    }

    if (byNamespace.presentation || byNamespace.events) {
      const combined = [...(byNamespace.presentation || []), ...(byNamespace.events || [])];
      await migratePresentationSection(combined);
    }

    // Migrate site settings from various namespaces
    const allForSettings = [
      ...(byNamespace.nav || []),
      ...(byNamespace.auth || []),
      ...(byNamespace.common || []),
      ...(byNamespace.hero || [])
    ];
    await migrateSiteSettings(allForSettings);

    console.log('\n✨ Migration completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('   1. Visit Sanity Studio to review migrated content');
    console.log('   2. Fill in any missing translations');
    console.log('   3. Update frontend to use new structure');
    console.log('   4. Test thoroughly');
    console.log('   5. When confident, can archive legacy translations');

  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    if (error.response) {
      console.error('Response:', await error.response.text());
    }
    process.exit(1);
  }
}

main();

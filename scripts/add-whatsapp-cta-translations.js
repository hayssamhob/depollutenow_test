#!/usr/bin/env node

/**
 * Add WhatsApp CTA translations to Sanity CMS
 * 
 * This script creates the translation documents in Sanity for the WhatsApp CTA section
 * in all supported languages (English, French, Spanish, Arabic)
 * 
 * Run with: node scripts/add-whatsapp-cta-translations.js
 */

import { createClient } from '@sanity/client';
import dotenv from 'dotenv';

dotenv.config();

const client = createClient({
  projectId: 'zlmud7gz',
  dataset: 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
});

const whatsappTranslations = [
  {
    namespace: 'hero',
    key: 'whatsapp.title',
    en: "Can't make it to a live presentation?",
    fr: "Vous ne pouvez pas assister à une présentation en direct ?",
    es: "¿No puedes asistir a una presentación en vivo?",
    ar: "هل لا يمكنك الحضور في البث المباشر؟",
    notes: 'WhatsApp CTA section - Main title'
  },
  {
    namespace: 'hero',
    key: 'whatsapp.description',
    en: "Chat with us on WhatsApp to get started!",
    fr: "Discutez avec nous sur WhatsApp pour commencer !",
    es: "¡Chatea con nosotros por WhatsApp para comenzar!",
    ar: "تواصل معنا على واتساب للبدء!",
    notes: 'WhatsApp CTA section - Description text'
  },
  {
    namespace: 'hero',
    key: 'whatsapp.button',
    en: "Message Us",
    fr: "Nous écrire",
    es: "Envíanos un mensaje",
    ar: "راسلنا",
    notes: 'WhatsApp CTA section - Button text'
  }
];

async function addTranslations() {
  try {
    console.log('🔄 Adding WhatsApp CTA translations to Sanity CMS...\n');

    if (!process.env.SANITY_WRITE_TOKEN) {
      console.error('❌ Error: SANITY_WRITE_TOKEN not found in environment variables');
      console.log('Please add your Sanity write token to .env file:');
      console.log('SANITY_WRITE_TOKEN=your_token_here\n');
      console.log('Get your token from: https://www.sanity.io/manage/personal/tokens');
      process.exit(1);
    }

    for (const translation of whatsappTranslations) {
      // Check if translation already exists
      const query = `*[_type == "translation" && namespace == $namespace && key == $key][0]`;
      const existing = await client.fetch(query, {
        namespace: translation.namespace,
        key: translation.key
      });

      if (existing) {
        // Update existing translation
        await client
          .patch(existing._id)
          .set({
            en: translation.en,
            fr: translation.fr,
            es: translation.es,
            ar: translation.ar,
            notes: translation.notes
          })
          .commit();
        console.log(`✅ Updated: ${translation.namespace}.${translation.key}`);
      } else {
        // Create new translation
        await client.create({
          _type: 'translation',
          namespace: translation.namespace,
          key: translation.key,
          en: translation.en,
          fr: translation.fr,
          es: translation.es,
          ar: translation.ar,
          notes: translation.notes
        });
        console.log(`✅ Created: ${translation.namespace}.${translation.key}`);
      }
    }

    console.log('\n✨ All WhatsApp CTA translations added successfully!');
    console.log('🔄 Now run: npm run sync-from-sanity');
    console.log('   to pull the translations to your local files.\n');

  } catch (error) {
    console.error('❌ Error adding translations to Sanity:', error);
    if (error.message) {
      console.error('Error message:', error.message);
    }
    process.exit(1);
  }
}

// Run the script
addTranslations();

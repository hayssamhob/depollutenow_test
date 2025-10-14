# Automated Translation Workflow

## Overview
This project uses Sanity CMS as the single source of truth for all translations. Translations are automatically synced between Sanity and local JSON files.

## Languages Supported
- **English (en)** - Default language
- **French (fr)** 
- **Spanish (es)**
- **Arabic (ar)**

## Workflow

### 1. Adding New Translations to Sanity

When you add new content that needs translation:

#### Option A: Using the Script (Recommended)
Create a script similar to `scripts/add-whatsapp-cta-translations.js`:

```javascript
const whatsappTranslations = [
  {
    namespace: 'hero',  // The i18n namespace (e.g., hero, crisis, treaty)
    key: 'whatsapp.title',  // The translation key (supports nested keys with dots)
    en: "Can't make it to a live presentation?",
    fr: "Vous ne pouvez pas assister à une présentation en direct ?",
    es: "¿No puedes asistir a una presentación en vivo?",
    ar: "هل لا يمكنك الحضور في البث المباشر؟",
    notes: 'WhatsApp CTA section - Main title'
  }
];
```

Then run the script:
```bash
npm run add-whatsapp-translations
```

#### Option B: Using Sanity Studio
1. Go to your Sanity Studio (https://depollute-now.sanity.studio/)
2. Create a new "Translation" document
3. Fill in:
   - **Namespace**: The i18n namespace (hero, crisis, treaty, nav, auth, common)
   - **Key**: The translation key (e.g., `whatsapp.title`)
   - **EN**: English translation (required)
   - **FR**: French translation
   - **ES**: Spanish translation
   - **AR**: Arabic translation
   - **Notes**: Context for translators

### 2. Syncing Translations from Sanity to Local Files

After adding or updating translations in Sanity, run:

```bash
npm run sync-from-sanity
```

This command:
- Fetches all translations from Sanity CMS
- Merges them with existing local translation files (preserves existing keys)
- Updates files in `public/locales/{language}/{namespace}.json`

**Note**: The sync script uses a merge strategy, so your existing translations won't be overwritten.

### 3. Using Translations in Components

In your React components:

```tsx
import { useTranslation } from 'react-i18next';

export function MyComponent() {
  const { t } = useTranslation('hero'); // Use the namespace
  
  return (
    <div>
      <h1>{t('whatsapp.title')}</h1>
      <p>{t('whatsapp.description')}</p>
      <button>{t('whatsapp.button')}</button>
    </div>
  );
}
```

### 4. Complete Workflow Example

**Scenario**: You want to add a new "Contact Us" section

1. **Create the translation script** (`scripts/add-contact-translations.js`):
```javascript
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

const contactTranslations = [
  {
    namespace: 'common',
    key: 'contact.title',
    en: "Get in Touch",
    fr: "Nous contacter",
    es: "Contáctanos",
    ar: "تواصل معنا",
    notes: 'Contact section - Main title'
  },
  {
    namespace: 'common',
    key: 'contact.description',
    en: "We'd love to hear from you!",
    fr: "Nous serions ravis de vous entendre!",
    es: "¡Nos encantaría saber de ti!",
    ar: "نحب أن نسمع منك!",
    notes: 'Contact section - Description'
  }
];

async function addTranslations() {
  try {
    console.log('🔄 Adding Contact translations to Sanity CMS...\n');

    for (const translation of contactTranslations) {
      const query = `*[_type == "translation" && namespace == $namespace && key == $key][0]`;
      const existing = await client.fetch(query, {
        namespace: translation.namespace,
        key: translation.key
      });

      if (existing) {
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

    console.log('\n✨ All translations added successfully!');
    console.log('🔄 Now run: npm run sync-from-sanity\n');

  } catch (error) {
    console.error('❌ Error adding translations to Sanity:', error);
    process.exit(1);
  }
}

addTranslations();
```

2. **Add script to package.json**:
```json
"scripts": {
  "add-contact-translations": "node scripts/add-contact-translations.js"
}
```

3. **Run the script**:
```bash
npm run add-contact-translations
```

4. **Sync from Sanity**:
```bash
npm run sync-from-sanity
```

5. **Use in your component**:
```tsx
import { useTranslation } from 'react-i18next';

export function ContactSection() {
  const { t } = useTranslation('common');
  
  return (
    <div>
      <h2>{t('contact.title')}</h2>
      <p>{t('contact.description')}</p>
    </div>
  );
}
```

## Available Scripts

- `npm run sync-from-sanity` - Sync translations from Sanity to local files
- `npm run add-whatsapp-translations` - Add WhatsApp CTA translations to Sanity

## Translation File Structure

```
public/locales/
├── en/
│   ├── hero.json
│   ├── crisis.json
│   ├── treaty.json
│   ├── nav.json
│   ├── auth.json
│   └── common.json
├── fr/
│   └── (same structure)
├── es/
│   └── (same structure)
└── ar/
    └── (same structure)
```

## Best Practices

1. **Always use namespaces**: Group related translations together (e.g., all hero section translations in the 'hero' namespace)

2. **Use nested keys**: For complex sections, use dot notation (e.g., `whatsapp.title`, `whatsapp.button`)

3. **Add notes**: Always include notes to provide context for translators

4. **Test after syncing**: After running `npm run sync-from-sanity`, test the application to ensure translations display correctly

5. **Keep Sanity as source of truth**: Always add new translations to Sanity first, then sync to local files

6. **Version control**: Commit both the script and the synced JSON files to version control

## Troubleshooting

### Translations not showing up
1. Check that you ran `npm run sync-from-sanity` after adding translations to Sanity
2. Verify the translation files exist in `public/locales/{language}/{namespace}.json`
3. Check that you're using the correct namespace and key in your component

### Sync script errors
1. Verify `SANITY_WRITE_TOKEN` is set in your `.env` file
2. Check your internet connection
3. Verify Sanity project ID is correct in the script

### Existing translations being overwritten
The sync script now uses a merge strategy, so existing translations should not be overwritten. If they are, check the script's merge logic in `scripts/sync-from-sanity.js`.

## Future Enhancements

1. **Automated sync on deploy**: Set up a webhook to sync translations automatically when content changes in Sanity
2. **Translation validation**: Add scripts to check for missing translations
3. **Auto-translation**: Integrate with translation APIs for initial translations
4. **Translation extraction**: Automatically extract hardcoded strings from components

## Resources

- [Sanity Studio](https://depollute-now.sanity.studio/)
- [i18next Documentation](https://www.i18next.com/)
- [react-i18next Documentation](https://react.i18next.com/)

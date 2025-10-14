# Translation System Documentation

## Overview

The Depollute Now application uses **i18next** with **react-i18next** for internationalization (i18n). Translations are managed centrally in **Sanity CMS** and synced to local JSON files for fast, offline loading.

## Supported Languages

- 🇬🇧 English (en) - Default
- 🇫🇷 French (fr)
- 🇪🇸 Spanish (es)
- 🇸🇦 Arabic (ar)

## Architecture

```
┌─────────────────┐
│   Sanity CMS    │  ← Source of truth for all translations
│  (translation)  │
└────────┬────────┘
         │
         │ sync-from-sanity.js
         ↓
┌─────────────────┐
│ Local JSON Files│  ← public/locales/{lang}/{namespace}.json
│   (committed)   │
└────────┬────────┘
         │
         │ i18next loads at runtime
         ↓
┌─────────────────┐
│  React App      │
│  (useTranslation│
│     hook)       │
└─────────────────┘
```

## File Structure

```
public/
└── locales/
    ├── en/
    │   ├── common.json
    │   ├── hero.json
    │   ├── crisis.json
    │   ├── treaty.json
    │   ├── nav.json
    │   ├── auth.json
    │   └── language.json
    ├── fr/
    ├── es/
    └── ar/
```

## Namespaces

Translations are organized by namespace:

- **common**: Shared UI elements, buttons, labels
- **hero**: Hero section content
- **crisis**: Crisis/statistics content
- **treaty**: Treaty/legal content
- **nav**: Navigation menu items
- **auth**: Authentication forms and messages
- **language**: Language switcher UI

## Usage in Code

### Basic Usage

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation('common');
  
  return <button>{t('submit')}</button>;
}
```

### Multiple Namespaces

```tsx
const { t } = useTranslation(['hero', 'common']);

return (
  <div>
    <h1>{t('hero:title')}</h1>
    <button>{t('common:submit')}</button>
  </div>
);
```

### With Variables

```tsx
const { t } = useTranslation('common');

return <p>{t('welcome', { name: 'John' })}</p>;
// Translation in JSON: "welcome": "Welcome, {{name}}!"
```

## Managing Translations

### Adding New Translations

1. **Add in Sanity CMS**
   - Go to https://depollute.sanity.studio
   - Navigate to "Translations"
   - Click "Create" → "Translation"
   - Fill in:
     - **Namespace**: Which section (e.g., `hero`, `common`)
     - **Key**: The translation key (e.g., `title`, `submit`)
     - **en, fr, es, ar**: Translations in each language
   - Click "Publish"

2. **Sync to Local Files**
   ```bash
   npm run sync-from-sanity
   ```

3. **Verify**
   - Check `public/locales/{lang}/{namespace}.json`
   - Test in browser by switching languages

4. **Commit**
   ```bash
   git add public/locales/
   git commit -m "feat: add new translations"
   ```

### Modifying Existing Translations

1. Edit the translation in Sanity CMS
2. Run `npm run sync-from-sanity`
3. Test in browser
4. Commit changes

### Removing Translations

1. Delete or unpublish in Sanity CMS
2. Run `npm run sync-from-sanity`
3. Commit changes

## Scripts

### `npm run sync-from-sanity`
Fetches all translations from Sanity CMS and writes them to local JSON files.

**When to use**: After making changes in Sanity CMS

### `npm run sync-translations`
Ensures all language files have the same structure as English (the source language). Adds missing keys with empty values.

**When to use**: When English has new keys that other languages don't have yet

## Automation

### GitHub Actions Workflow

The project includes a GitHub Actions workflow (`.github/workflows/sync-translations.yml`) that automatically syncs translations:

- **On push to main**: Syncs after code changes
- **Daily at 2 AM UTC**: Catches CMS updates made by content editors
- **Manual trigger**: Can be run manually from GitHub Actions tab

The workflow:
1. Fetches translations from Sanity CMS
2. Writes to local files
3. Commits changes if translations were updated
4. Uses `[skip ci]` to prevent infinite loops

### Required Secrets

Add these secrets in GitHub Settings → Secrets and Variables → Actions:

- `VITE_SANITY_PROJECT_ID`
- `VITE_SANITY_DATASET`
- `VITE_SANITY_API_VERSION`

## Troubleshooting

### Translations not updating in browser

1. **Clear browser cache** or do hard refresh (Cmd+Shift+R / Ctrl+Shift+R)
2. **Check the JSON files** - Open `public/locales/{lang}/{namespace}.json` to verify content
3. **Check console** - Look for i18next errors in browser console
4. **Verify namespace** - Make sure you're using the correct namespace in `useTranslation()`

### Infinite loop / Too many re-renders

This was fixed by removing the `languageChanged` event listener in `i18n/config.ts`. The infinite loop occurred because:
- Language change triggered `languageChanged` event
- Event handler called `addResourceBundle`
- `addResourceBundle` triggered another `languageChanged` event
- Loop continues...

**Solution**: Load translations once at init, not on every language change.

### Missing translations showing as keys

1. **Check Sanity CMS** - Verify the translation exists
2. **Sync translations** - Run `npm run sync-from-sanity`
3. **Check namespace** - Ensure you're using the correct namespace
4. **Check key path** - Verify the translation key matches exactly

### Arabic (RTL) not working

The FloatingLanguageSwitcher component automatically sets:
```typescript
document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
```

If Arabic layout is incorrect:
1. Check that `dir="rtl"` is set on `<html>` element
2. Verify Tailwind RTL support is configured
3. Test with browser DevTools

## Best Practices

### ✅ Do

- Always add translations for ALL supported languages
- Use descriptive, hierarchical keys (e.g., `hero.cta.button`, not `btn1`)
- Test language switching after making changes
- Commit translation files along with code changes
- Use namespaces to organize related translations
- Keep translation keys in English for consistency

### ❌ Don't

- Don't manually edit `public/locales/` files (they're auto-generated)
- Don't hardcode text in components
- Don't use special characters in translation keys
- Don't create translations without syncing from Sanity
- Don't forget to test all languages, especially RTL (Arabic)

## Language Switcher Component

The `FloatingLanguageSwitcher` component provides a hover-triggered language selector:

- Fixed position (top-right corner)
- Shows current language
- Hover to reveal other languages
- Updates page immediately on selection
- Persists language choice in localStorage and cookie

## Advanced: Adding a New Language

1. **Update language constants** in `src/i18n/config.ts`:
   ```typescript
   const supportedLanguages = ['en', 'fr', 'es', 'ar', 'de'] as const;
   ```

2. **Add to FloatingLanguageSwitcher**:
   ```typescript
   const languages = [
     // ... existing
     { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
   ];
   ```

3. **Add to Sanity schema** (`sanity/schemas/translation.ts`):
   ```typescript
   {
     name: 'de',
     type: 'text',
     title: 'German',
   }
   ```

4. **Create directory**: `public/locales/de/`

5. **Run sync**: `npm run sync-from-sanity`

6. **Add translations** in Sanity CMS for the new language

## Related Files

- `src/i18n/config.ts` - i18next configuration
- `src/lib/translations.ts` - Sanity CMS fetching logic
- `scripts/sync-from-sanity.js` - Sync script
- `scripts/sync-translations.js` - Key structure sync
- `.github/workflows/sync-translations.yml` - Automation
- `.windsurf/config.json` - AI assistant instructions

## Support

For issues or questions about translations:
1. Check this documentation
2. Review the i18next docs: https://www.i18next.com/
3. Check Sanity CMS docs: https://www.sanity.io/docs
4. Contact the development team

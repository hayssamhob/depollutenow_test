# 🌐 Complete Translation Management System

This project includes a comprehensive, foolproof translation management system that keeps everything in sync: your code, local JSON files, and Sanity CMS.

## 🎯 Features

- ✅ **Visual Translation Editor** - Manage all translations through a beautiful UI
- ✅ **Auto-detect Text** - Automatically wraps hardcoded text in `t()` calls
- ✅ **Bidirectional Sync** - Keep Sanity CMS and local files in perfect sync
- ✅ **Multi-language Support** - English, French, Spanish, Arabic
- ✅ **Real-time Preview** - See changes instantly in your app
- ✅ **Export/Import** - Download translations as JSON
- ✅ **Foolproof** - Automated workflows prevent errors

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file:

```env
VITE_SANITY_PROJECT_ID=zlmud7gz
VITE_SANITY_DATASET=production
SANITY_AUTH_TOKEN=your_token_here
VITE_ENABLE_TRANSLATION_UI=true
```

Get your Sanity auth token from: https://sanity.io/manage

### 3. Start Development

```bash
npm run dev
```

You'll see a floating globe button (🌐) in the bottom-right corner. Click it to open the Translation Manager!

## 📚 How It Works

### Component Flow

```
Your React Components
    ↓
t() function calls
    ↓
Local JSON files (public/locales/)
    ↕ (bidirectional sync)
Sanity CMS (single source of truth)
```

### File Structure

```
├── public/locales/          # Translation JSON files
│   ├── en/
│   │   ├── common.json
│   │   ├── hero.json
│   │   └── treaty.json
│   ├── fr/
│   ├── es/
│   └── ar/
├── scripts/
│   ├── i18n/
│   │   └── analyze-components.js   # Auto-wraps text in t()
│   ├── auto-i18n.js                # Main automation script
│   ├── sync-to-sanity.js           # Push to Sanity
│   └── sync-from-sanity.js         # Pull from Sanity
├── netlify/functions/
│   ├── translations-update.js      # API: Update translation
│   ├── sync-to-sanity.js          # API: Sync to Sanity
│   └── sync-from-sanity.js        # API: Sync from Sanity
└── src/components/admin/
    ├── TranslationManager.tsx      # Visual UI
    └── TranslationManagerButton.tsx # Floating button
```

## 🛠️ Usage Scenarios

### Scenario 1: Adding New Text to Components

**Option A: Manual (Recommended)**
```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation('common');
  
  return (
    <h1>{t('my_component.title', { defaultValue: 'Welcome!' })}</h1>
  );
}
```

**Option B: Automatic**
```bash
npm run i18n:auto
```

This will:
1. Scan all components for hardcoded text
2. Wrap text in `t()` calls
3. Update local JSON files
4. Generate a report

### Scenario 2: Updating Translations via UI

1. Click the 🌐 button in the bottom-right
2. Search for the key you want to edit
3. Click the edit icon (✏️) next to any translation
4. Type the new translation
5. Click the checkmark (✅) to save

The translation is instantly:
- Saved to local JSON
- Reflected in your app
- Ready to sync to Sanity

### Scenario 3: Syncing with Sanity

**From the UI:**
1. Open Translation Manager (🌐 button)
2. Click "Sync to Sanity" to push local changes
3. Click "Sync from Sanity" to pull remote changes

**From the Command Line:**
```bash
# Push local translations to Sanity
SANITY_AUTH_TOKEN=your_token npm run i18n:sync-to-sanity

# Pull translations from Sanity
SANITY_AUTH_TOKEN=your_token npm run i18n:sync-from-sanity

# Or use the original sync script
npm run sync-from-sanity
```

### Scenario 4: Adding a New Language

1. Add language to `src/i18n/config.ts`
2. Create folder: `public/locales/de/` (for German, for example)
3. Copy an existing JSON file and translate
4. Sync to Sanity: `npm run i18n:sync-to-sanity`

### Scenario 5: Exporting Translations

1. Open Translation Manager
2. Click "Export JSON"
3. Share with translators
4. Import back via Sanity or manually update files

## 📖 API Reference

### Translation Manager UI

**Features:**
- **Search** - Find translations by key or value
- **Filter by Namespace** - View specific sections (common, hero, treaty)
- **Filter by Language** - Focus on one language at a time
- **Inline Editing** - Click to edit, see changes immediately
- **Batch Operations** - Sync all at once

**Keyboard Shortcuts:**
- `Enter` - Save current edit
- `Escape` - Cancel current edit

### CLI Commands

```bash
# Auto-wrap text in t() calls
npm run i18n:auto

# Sync to Sanity CMS
npm run i18n:sync-to-sanity

# Sync from Sanity CMS
npm run i18n:sync-from-sanity

# Legacy sync command (backward compatible)
npm run sync-from-sanity
```

### Serverless Functions

**POST `/api/translations/update`**
```json
{
  "namespace": "common",
  "key": "hero.title",
  "lang": "en",
  "value": "New Title"
}
```

**POST `/api/translations/sync-to-sanity`**
- No body required
- Returns sync report

**POST `/api/translations/sync-from-sanity`**
- No body required
- Returns sync report

## 🔒 Security & Best Practices

### Environment Variables

**Never commit these to Git:**
- `SANITY_AUTH_TOKEN` - Keep in `.env` (gitignored)

**Safe to commit:**
- `VITE_SANITY_PROJECT_ID`
- `VITE_SANITY_DATASET`

### Production Deployment

**Disable Translation UI in production:**
```env
VITE_ENABLE_TRANSLATION_UI=false
```

Or only enable for admin users in your code.

### Backup Strategy

1. **Local Files** - Committed to Git
2. **Sanity CMS** - Has version history
3. **Exports** - Regular JSON exports

All three serve as backups!

## 🐛 Troubleshooting

### Translation Manager not appearing?

Check:
1. `VITE_ENABLE_TRANSLATION_UI=true` in `.env`
2. You're in development mode (`npm run dev`)
3. The button is in bottom-right corner (might be hidden by other elements)

### Sync failing?

1. Verify `SANITY_AUTH_TOKEN` is set correctly
2. Check token has write permissions
3. Review console for error messages

### Translations not updating?

1. Hard refresh browser (Cmd/Ctrl + Shift + R)
2. Check if i18n is loaded: `localStorage.getItem('i18nextLng')`
3. Verify JSON file syntax is valid

### Auto-wrap not working?

The auto-wrap script is conservative and may skip:
- Very short text (< 2 characters)
- Already wrapped text
- Code comments
- Template literals

Review `i18n-report.json` for details.

## 🎓 Advanced Usage

### Custom Namespaces

To add a new namespace:

1. Create JSON files in each language folder:
   ```
   public/locales/en/myNamespace.json
   public/locales/fr/myNamespace.json
   public/locales/es/myNamespace.json
   public/locales/ar/myNamespace.json
   ```

2. Use in components:
   ```tsx
   const { t } = useTranslation('myNamespace');
   ```

3. Sync to Sanity:
   ```bash
   npm run i18n:sync-to-sanity
   ```

### Nested Keys

Both dot notation and object notation work:

**JSON:**
```json
{
  "hero": {
    "title": "Welcome",
    "subtitle": "Get started"
  }
}
```

**Usage:**
```tsx
t('hero.title')
t('hero.subtitle')
```

### Pluralization

```tsx
t('items', { count: 5 })
```

**JSON:**
```json
{
  "items_one": "{{count}} item",
  "items_other": "{{count}} items"
}
```

### Variables

```tsx
t('welcome', { name: 'John' })
```

**JSON:**
```json
{
  "welcome": "Hello {{name}}!"
}
```

## 📊 Reports

### i18n-report.json

Generated after running `npm run i18n:auto`:

```json
{
  "timestamp": "2025-10-17T09:00:00.000Z",
  "filesProcessed": 15,
  "newTranslations": 47,
  "changesByFile": {
    "src/components/Hero.tsx": ["hero.title", "hero.subtitle"]
  }
}
```

### sanity-sync-report.json

Generated after syncing with Sanity:

```json
{
  "updated": ["common", "hero"],
  "created": ["treaty"],
  "errors": []
}
```

## 🤝 Workflow Recommendations

### Daily Development
1. Write code with `t()` calls and `defaultValue`
2. Use Translation Manager to refine text
3. Commit local JSON files

### Weekly
1. Review Translation Manager for missing translations
2. Sync to Sanity: `npm run i18n:sync-to-sanity`
3. Have translators review in Sanity

### Before Deployment
1. Sync from Sanity: `npm run i18n:sync-from-sanity`
2. Test all languages
3. Export backup JSON

## 🌟 Summary

This system gives you:
- **No manual JSON editing** - Use the visual UI
- **No broken keys** - Auto-detection prevents typos
- **No sync conflicts** - Bidirectional sync keeps everything aligned
- **No lost work** - Multiple backups (Git, Sanity, exports)

**The Translation Manager is your single source of control!**

---

Need help? Check the console logs or review the generated reports for detailed information.

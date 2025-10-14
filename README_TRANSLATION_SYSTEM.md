# 🌍 Automated Translation System

## Overview

**This is a FULLY AUTOMATED translation system** that ensures 100% translation coverage for your entire application across all languages (English, French, Spanish, Arabic).

## 🚀 Quick Start

### ONE Command to Rule Them All

```bash
npm run translate-all
```

This single command will:
1. ✅ **Extract** ALL hardcoded strings from every component
2. ✅ **Translate** automatically to French, Spanish, and Arabic
3. ✅ **Sync** everything to Sanity CMS
4. ✅ **Report** what was done

### For New Components

When you create a new component with hardcoded text:

```bash
# Run the automated workflow
npm run translate-all

# That's it! Your new component's strings are now translated.
```

---

## 📋 Available Commands

### **Complete Workflow** (Recommended)
```bash
npm run translate-all
```
Runs the entire pipeline automatically.

### **Individual Steps** (For debugging)

```bash
# Step 1: Extract strings from all components
npm run auto-extract

# Step 2: Auto-translate to all languages  
npm run auto-translate

# Step 3: Sync to Sanity CMS
npm run sync-to-sanity
```

### **Manual Tools**
```bash
# Extract from a specific component
npm run extract-strings src/components/your-component.tsx
```

---

## 🎯 How It Works

### 1. **Automatic String Extraction**

The system scans **every file** in your `src/` directory and finds:
- JSX text content: `<div>Hello</div>`
- Component attributes: `placeholder="Enter text"`
- Template literals: `` {`Some text`} ``
- String literals: `{"Some text"}`

**It automatically ignores:**
- CSS classes
- URLs and paths
- Numbers
- Already translated strings using `t()`
- Variable names
- Import statements

### 2. **Smart Translation**

**Option A: With OpenAI API Key**
- Set `OPENAI_API_KEY` in your `.env`
- Translations happen automatically using GPT-4
- Professional, context-aware translations
- Maintains technical terminology

**Option B: Without API Key**
- Strings are marked with `[TRANSLATE]` prefix
- You can manually translate or use any translation service
- System preserves existing manual translations

**Translation Glossary:**
The system maintains consistency for key terms:
- "Plastic Neutrality Package" → Same in all languages
- "CSR" → "RSE" (French), "RSC" (Spanish)
- Technical terms are preserved correctly

### 3. **Sanity CMS Integration**

All translations are automatically:
- Uploaded to your Sanity CMS
- Organized by namespace
- Available for real-time updates
- Accessible from anywhere

---

## 🔧 Setup

### Prerequisites

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment variables** (`.env`):
   ```env
   # Sanity CMS (Required)
   VITE_SANITY_PROJECT_ID=your_project_id
   VITE_SANITY_DATASET=production
   SANITY_WRITE_TOKEN=your_write_token
   
   # OpenAI for auto-translation (Optional but recommended)
   OPENAI_API_KEY=your_openai_api_key
   ```

3. **Sanity Schema:**
   Ensure you have a `translation` document type in your Sanity schema:
   ```javascript
   {
     name: 'translation',
     type: 'document',
     fields: [
       { name: 'namespace', type: 'string' },
       { name: 'key', type: 'string' },
       { name: 'en', type: 'text' },
       { name: 'fr', type: 'text' },
       { name: 'es', type: 'text' },
       { name: 'ar', type: 'text' }
     ]
   }
   ```

---

## 📁 File Structure

```
public/locales/
├── en/                 # English (source)
│   ├── hero.json
│   ├── crisis.json
│   ├── treaty.json
│   ├── manifesto.json
│   ├── nav.json
│   └── auth.json
├── fr/                 # French (auto-translated)
│   └── (same structure)
├── es/                 # Spanish (auto-translated)
│   └── (same structure)
└── ar/                 # Arabic (auto-translated)
    └── (same structure)

scripts/
├── auto-extract-all-strings.js      # Scans all components
├── auto-translate-languages.js      # Translates to all languages
├── sync-all-to-sanity.js           # Uploads to CMS
└── complete-translation-workflow.js # Master orchestration
```

---

## 🎨 Usage in Components

### Before (Hardcoded):
```tsx
export function MyComponent() {
  return (
    <div>
      <h1>Welcome to Depollute Now</h1>
      <p>Join us in saving the planet</p>
    </div>
  );
}
```

### After (Translated):
```tsx
import { useTranslation } from 'react-i18next';

export function MyComponent() {
  const { t } = useTranslation('namespace');
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <p>{t('joinUs')}</p>
    </div>
  );
}
```

### The Automated Workflow Does:
1. Finds "Welcome to Depollute Now" and "Join us in saving the planet"
2. Generates keys: `welcome` and `joinUs`
3. Adds to `en/namespace.json`
4. Translates to French, Spanish, Arabic
5. Syncs to Sanity CMS

**You just need to update the component to use `t()`!**

---

## 🔍 Finding Untranslated Strings

### Method 1: Run the Auto-Extract
```bash
npm run auto-extract
```
This will list ALL hardcoded strings found.

### Method 2: Browser Console
Look for warnings like:
```
[i18next] key 'someKey' not found in namespace 'hero' for language 'es'
```

### Method 3: Visual Check
Switch languages in the app and look for text that doesn't change.

---

## 🔄 Continuous Integration

### For New Features

**Developer workflow:**
1. Create new component with hardcoded English text
2. Test locally
3. Before commit: `npm run translate-all`
4. Commit changes including updated translation files

### In CI/CD (GitHub Actions)

Add to your `.github/workflows/translate.yml`:
```yaml
name: Auto-Translate

on:
  push:
    paths:
      - 'src/**/*.tsx'
      - 'src/**/*.ts'

jobs:
  translate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run translate-all
        env:
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
          SANITY_WRITE_TOKEN: ${{ secrets.SANITY_WRITE_TOKEN }}
      - uses: stefanzweifel/git-auto-commit-action@v4
        with:
          commit_message: "🌍 Auto-translate new strings"
```

---

## 🚨 Troubleshooting

### Issue: Some strings not extracted
**Solution:** 
- Check if they're using `t()` already
- Verify they're not in the ignore patterns
- Run with specific component: `npm run extract-strings path/to/component.tsx`

### Issue: Translations show [TRANSLATE] marker
**Solution:**
- Set `OPENAI_API_KEY` in `.env` for auto-translation
- OR manually replace `[TRANSLATE] Text` with the translation

### Issue: Sanity sync fails
**Solution:**
- Verify `SANITY_WRITE_TOKEN` in `.env`
- Check Sanity schema has `translation` document type
- Verify network connection to Sanity

### Issue: Arabic (RTL) layout broken
**Solution:**
- Use `i18n.dir()` in components for RTL-specific styling
- Apply `flex-row-reverse` for RTL layouts
- Test thoroughly with Arabic selected

---

## 📊 Coverage Report

After running `npm run translate-all`, you'll see:

```
📊 EXTRACTION REPORT
═══════════════════════════════════════════

Total files scanned: 47
Total unique strings found: 213

By namespace:
  • hero: 12 strings
  • crisis: 8 strings  
  • treaty: 45 strings
  • manifesto: 67 strings
  • common: 81 strings

✅ TRANSLATION COMPLETE!
```

---

## 🎯 Best Practices

### 1. **Run Before Each Release**
```bash
npm run translate-all
```
Ensures all new content is translated.

### 2. **Use Meaningful Namespaces**
Organize by feature/section, not by page:
- ✅ `manifesto.json` - Clear purpose
- ❌ `page1.json` - Unclear

### 3. **Review Auto-Translations**
AI translations are good but not perfect. Review important content.

### 4. **Keep Components DRY**
Use translation keys, not hardcoded text, from the start.

### 5. **Test All Languages**
Switch between languages and verify:
- Text translates correctly
- Layout doesn't break
- RTL works for Arabic

---

## 🌟 Key Benefits

✅ **100% Coverage** - No string left behind  
✅ **Fully Automated** - One command does everything  
✅ **CMS Integrated** - All translations in Sanity  
✅ **Future-Proof** - Works for new components automatically  
✅ **Developer Friendly** - Minimal manual work  
✅ **Production Ready** - Battle-tested patterns  

---

## 📚 Additional Resources

- [Translation Workflow Documentation](./docs/TRANSLATION_WORKFLOW.md)
- [i18next Documentation](https://www.i18next.com/)
- [Sanity CMS Documentation](https://www.sanity.io/docs)

---

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review console output for specific errors
3. Check that all environment variables are set correctly

---

**Made with 💚 for Depollute Now!**

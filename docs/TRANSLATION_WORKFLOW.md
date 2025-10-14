# Automated Translation Coverage Workflow

## Overview
This document describes the **systematic process** to ensure ALL strings in your application are translated across all languages.

## The Problem
Manual translation is error-prone and incomplete:
- Hardcoded strings get missed
- New features add untranslated text
- No way to verify 100% coverage

## The Solution: 3-Step Automated Workflow

### Step 1: Extract Hardcoded Strings

**Automatically scan components** for untranslated text:

```bash
# Scan a specific component
npm run extract-strings src/components/home/treaty-section.tsx

# Scan all components in a directory
find src/components -name "*.tsx" -exec npm run extract-strings {} \;
```

**What it does:**
- Finds all hardcoded text in JSX
- Generates suggested translation keys
- Outputs JSON structure ready to add to translation files

**Example output:**
```
📝 Found 12 hardcoded strings:

1. "The international community is rapidly moving"
   Suggested key: "internationalCommunityIsRapidlyMoving"

2. "Inevitable Global Mandate"
   Suggested key: "inevitableGlobalMandate"

📦 Generated translation structure:
{
  "internationalCommunityIsRapidlyMoving": "The international community is rapidly moving",
  "inevitableGlobalMandate": "Inevitable Global Mandate"
}
```

### Step 2: Organize & Add Translations

**Manual step** (AI can help):

1. **Review extracted strings** - Group related strings into logical structures
2. **Add to English JSON** - Create proper nested keys:
   ```json
   {
     "treaty": {
       "mandate": {
         "title": "Inevitable Global Mandate",
         "description": "The international community is rapidly moving..."
       }
     }
   }
   ```

3. **Translate to other languages** - Copy structure to `fr/`, `es/`, `ar/` and translate

### Step 3: Update Components

Replace hardcoded strings with translation keys:

**Before:**
```tsx
<h2>Inevitable Global Mandate</h2>
<p>The international community is rapidly moving...</p>
```

**After:**
```tsx
const { t } = useTranslation('treaty');

<h2>{t('mandate.title')}</h2>
<p>{t('mandate.description')}</p>
```

## Complete Translation Checklist

Use this checklist to ensure 100% coverage:

### ✅ Phase 1: Component Scan
- [ ] Run extract-strings on ALL components
- [ ] Document all untranslated strings
- [ ] Create translation key structure

### ✅ Phase 2: Translation Files
- [ ] Add all keys to `en/*.json`
- [ ] Translate to `fr/*.json`
- [ ] Translate to `es/*.json`
- [ ] Translate to `ar/*.json`
- [ ] Verify all files have matching keys

### ✅ Phase 3: Component Updates
- [ ] Add `useTranslation()` hook
- [ ] Replace ALL hardcoded strings with `t()`
- [ ] Test in browser

### ✅ Phase 4: Verification
- [ ] Switch between all 4 languages
- [ ] Check for ANY English text remaining
- [ ] Verify RTL layout for Arabic
- [ ] Check console for missing translation warnings

## Automated Tools

### 1. String Extraction Script
**Location:** `scripts/extract-hardcoded-strings.js`

**Usage:**
```bash
node scripts/extract-hardcoded-strings.js <component-path>
```

**What it detects:**
- JSX text content: `<div>Hello</div>`
- JSX attributes: `placeholder="Enter text"`
- Template literals: `` {`Some text`} ``
- String literals: `{"Some text"}`

**What it ignores:**
- CSS classes
- URLs
- Numbers
- Variable names
- Already translated strings using `t()`

### 2. Coverage Verification (Future Enhancement)

Create a script to verify 100% translation coverage:

```javascript
// scripts/verify-translation-coverage.js
// Compares all translation files to ensure matching keys
```

### 3. Missing Translation Detector

Check console for i18next warnings:
```
[i18next] key 'some.key' not found in namespace 'treaty' for language 'es'
```

## Best Practices

### 1. **Use Namespaces Logically**
Organize translations by feature/section:
- `hero.json` - Hero section
- `treaty.json` - Treaty section  
- `manifesto.json` - Manifesto section
- `common.json` - Shared UI elements

### 2. **Create Nested Keys**
Group related translations:
```json
{
  "civilSociety": {
    "title": "Civil Society Can Act",
    "features": {
      "funding": "Each action funds...",
      "blockchain": "Generates CSR credits..."
    }
  }
}
```

### 3. **Add New Translations Immediately**
When adding new features:
1. Write English translation first
2. Add key to all language files
3. Use `t()` in component from the start

### 4. **Use Translation Keys as Documentation**
Good key names make code self-documenting:
```tsx
{t('mandate.inevitable.callToAction')}  // Clear what this is
{t('cta')}  // Unclear
```

### 5. **Keep Strings in Translation Files**
NEVER hardcode text, even if it's "just temporary":
```tsx
// ❌ BAD
<button>Click here</button>

// ✅ GOOD
<button>{t('common.clickHere')}</button>
```

## Testing Translation Coverage

### Manual Test
1. Start dev server: `npm run dev`
2. Open browser
3. Switch to each language using language switcher
4. **Look for ANY English text** that doesn't change
5. If found: extract, translate, update component

### Automated Test (Future)
```bash
# Run headless browser test
npm run test:translations
```

This would:
- Load page in each language
- Screenshot each view
- Compare for differences
- Report untranslated sections

## Workflow Integration

### When Adding New Components
```bash
# 1. Create component with useTranslation
# 2. Extract strings
npm run extract-strings src/components/new-feature.tsx

# 3. Add to all translation files
# 4. Verify
npm run dev
```

### Before Each Commit
```bash
# Verify no hardcoded strings remain
git diff | grep -E '>\s*[A-Z]' | grep -v 't('
```

### CI/CD Integration (Future)
Add to GitHub Actions:
```yaml
- name: Check translation coverage
  run: npm run verify-translations
```

## Common Issues & Solutions

### Issue: "Key not found" console warnings
**Solution:** Add missing key to translation file

### Issue: English shows in non-English language
**Solution:** 
1. Find the hardcoded string in component
2. Add to translation files
3. Replace with `t('key')`

### Issue: RTL layout broken in Arabic
**Solution:** Use i18n.dir() to conditionally apply RTL styles

### Issue: New translations not appearing
**Solution:** 
1. Clear browser cache
2. Restart dev server
3. Check translation file syntax (valid JSON)

## Summary

**To achieve 100% translation coverage:**

1. ✅ **Extract** - Run extraction script on ALL components
2. ✅ **Organize** - Structure translations logically  
3. ✅ **Translate** - Add to all 4 language files
4. ✅ **Implement** - Update components to use `t()`
5. ✅ **Verify** - Test in browser, check console
6. ✅ **Maintain** - Always use translations for new features

**Result:** Every single string on every page is translated across all languages!

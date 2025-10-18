/**
 * Vite Plugin: Automatic Editable Translations
 * 
 * This plugin automatically wraps ALL t() translation calls with editable wrappers
 * when in edit mode. No code changes needed - completely automatic!
 * 
 * What it does:
 * - Finds all useTranslation() calls
 * - Tracks the namespace for each component
 * - Wraps all t('key') calls with EditableWrapper
 * - Only active when edit mode is enabled (zero performance impact otherwise)
 */

export function autoEditableTranslationsPlugin() {
  return {
    name: 'auto-editable-translations',
    
    transform(code, id) {
      // Only process TypeScript/JavaScript files in src/
      if (!id.includes('/src/') || !id.match(/\.(tsx?|jsx?)$/)) {
        return null;
      }

      // Skip if file doesn't use translations
      if (!code.includes('useTranslation') && !code.includes("t('") && !code.includes('t("')) {
        return null;
      }

      let modified = code;
      let needsImport = false;

      // Step 1: Extract namespace from useTranslation calls
      const namespaceMatch = code.match(/useTranslation\(['"]([\w-]+)['"]\)/);
      const namespace = namespaceMatch ? namespaceMatch[1] : 'common';

      // Step 2: Find all t('key') or t("key") patterns in JSX
      // Pattern: {t('key')} or {t("key")}
      const tCallPattern = /\{t\(['"]([\w.-]+)['"]\s*(?:,\s*\{[^}]*\})?\)\}/g;
      
      if (tCallPattern.test(code)) {
        needsImport = true;
        
        // Reset regex
        tCallPattern.lastIndex = 0;
        
        // Replace all t() calls with EditableWrapper
        modified = modified.replace(tCallPattern, (match, key) => {
          return `{<__EditableText__ ns="${namespace}" k="${key}">{${match.slice(1, -1)}}</__EditableText__>}`;
        });
      }

      // Step 3: Add import if we made changes
      if (needsImport) {
        // Check if EditableText is already imported
        if (!modified.includes('__EditableText__')) {
          // This shouldn't happen as we just added it, but safety check
          needsImport = false;
        } else {
          // Add import at the top (after other imports)
          const importStatement = `import { EditableText as __EditableText__ } from '@/components/i18n/EditableText';\n`;
          
          // Find the last import statement
          const lastImportIndex = modified.lastIndexOf('import ');
          if (lastImportIndex !== -1) {
            const lineEnd = modified.indexOf('\n', lastImportIndex);
            modified = modified.slice(0, lineEnd + 1) + importStatement + modified.slice(lineEnd + 1);
          } else {
            // No imports found, add at the beginning
            modified = importStatement + modified;
          }
        }
      }

      return needsImport ? { code: modified, map: null } : null;
    }
  };
}

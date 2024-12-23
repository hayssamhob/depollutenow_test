import { en } from '@/locales/en/translation.json';

type DeepKeys<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}.${DeepKeys<T[K]>}`
          : K
        : never;
    }[keyof T]
  : never;

type TranslationKeys = DeepKeys<typeof en>;

export function validateTranslation(translation: Record<string, any>, baseLang = en) {
  const missing: string[] = [];
  const extra: string[] = [];

  function traverse(obj: any, baseObj: any, path = '') {
    for (const key in baseObj) {
      const currentPath = path ? `${path}.${key}` : key;
      if (!(key in obj)) {
        missing.push(currentPath);
      } else if (typeof baseObj[key] === 'object') {
        traverse(obj[key], baseObj[key], currentPath);
      }
    }

    // Check for extra keys
    for (const key in obj) {
      const currentPath = path ? `${path}.${key}` : key;
      if (!(key in baseObj)) {
        extra.push(currentPath);
      }
    }
  }

  traverse(translation, baseLang);

  return { missing, extra };
}

export function validateTranslationFile(locale: string): { missing: string[]; extra: string[] } {
  try {
    const translation = require(`@/locales/${locale}/translation.json`);
    return validateTranslation(translation);
  } catch (error) {
    console.error(`Error loading translation file for locale ${locale}:`, error);
    return { missing: [], extra: [] };
  }
}

import i18n, { InitOptions } from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import Backend from 'i18next-http-backend';
import { buildI18nBundles } from '../lib/translations';

// Enable debug only in development
const isDev = process.env.NODE_ENV === 'development';

// Define namespaces as a constant object
const NAMESPACES = {
  COMMON: 'common',
  HERO: 'hero',
  CRISIS: 'crisis',
  TREATY: 'treaty',
  NAV: 'nav',
  AUTH: 'auth',
  LANGUAGE: 'language',
  MANIFESTO: 'manifesto'
} as const;

export type Namespace = typeof NAMESPACES[keyof typeof NAMESPACES];

export const namespaces = NAMESPACES as Record<keyof typeof NAMESPACES, Namespace>;

const defaultLanguage = 'en';
const supportedLanguages = ['en', 'fr', 'es', 'ar'] as const;
export type SupportedLanguage = typeof supportedLanguages[number];

// Default resources for fallback
const defaultResources: Record<SupportedLanguage, Record<Namespace, any>> = {
  en: {
    common: {},
    hero: {},
    crisis: {},
    treaty: {},
    nav: {},
    auth: {},
    language: {},
    manifesto: {}
  },
  fr: {
    common: {},
    hero: {},
    crisis: {},
    treaty: {},
    nav: {},
    auth: {},
    language: {},
    manifesto: {}
  },
  es: {
    common: {},
    hero: {},
    crisis: {},
    treaty: {},
    nav: {},
    auth: {},
    language: {},
    manifesto: {}
  },
  ar: {
    common: {},
    hero: {},
    crisis: {},
    treaty: {},
    nav: {},
    auth: {},
    language: {},
    manifesto: {}
  }
};

// Initialize i18n with simple local file loading
const initI18n = async () => {
  const i18nOptions: InitOptions = {
    lng: defaultLanguage,
    fallbackLng: defaultLanguage,
    supportedLngs: [...supportedLanguages],
    load: 'languageOnly',
    
    // Debug only in development
    debug: isDev,
    
    // React i18next options
    react: {
      useSuspense: true,
      nsMode: 'fallback' as const
    },
    
    // Backend configuration - points to our public/locales folder
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
      requestOptions: {
        cache: isDev ? 'no-cache' : 'default'
      }
    },
    
    // Namespace configuration
    ns: Object.values(NAMESPACES),
    defaultNS: NAMESPACES.COMMON,
    
    // Key configuration
    keySeparator: '.',
    nsSeparator: '::',
    
    // Allow arrays in translations
    returnObjects: true,
    returnNull: false,
    returnEmptyString: true,
    
    // Interpolation
    interpolation: {
      escapeValue: false
    },
    
    // Error handling - only log missing keys in development
    saveMissing: isDev,
    missingKeyHandler: (lngs, ns, key) => {
      if (isDev) {
        console.warn(`Missing translation: ${key} in namespace ${ns} for language ${lngs.join(', ')}`);
      }
    },
    
    // Performance
    initImmediate: false,
    
    // Language detection
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'navigator'],
      caches: ['cookie'],
      lookupQuerystring: 'lng',
      lookupCookie: 'i18next',
      lookupLocalStorage: 'i18nextLng',
      cookieMinutes: 10,
      cookieDomain: window.location.hostname
    }
    };

    await i18n
      .use(Backend)
      .use(LanguageDetector)
      .use(initReactI18next)
      .init(i18nOptions);

    // Optionally load Sanity CMS translations as enhancement (non-blocking)
    try {
      const bundles = await buildI18nBundles();
      Object.entries(bundles).forEach(([lng, byNs]) => {
        Object.entries(byNs).forEach(([ns, dict]) => {
          // Merge with existing translations (deep merge, don't overwrite)
          i18n.addResourceBundle(lng, ns, dict, true, false);
        });
      });
    } catch (err) {
      if (import.meta.env.DEV) {
        console.warn('[i18n] Failed to fetch translations from Sanity (continuing with local files):', err);
      }
    }
  };

// Initialize i18n
initI18n().catch(console.error);

// Helper function to load namespaces
const loadNamespaces = (namespaces: string[]) => {
  return i18n.loadNamespaces(namespaces);
};

// Helper function to change language
const changeLanguage = (lng: string) => {
  return i18n.changeLanguage(lng);
};

// Helper function to get translation
const t = (key: string, options?: any) => {
  return i18n.t(key, options);
};

// Export everything
export { i18n, loadNamespaces, changeLanguage, t };

// Export the instance by default
export default i18n;

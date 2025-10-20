import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import Backend from 'i18next-http-backend';

const isDev = process.env.NODE_ENV === 'development';

// Initialize i18n with HTTP backend in development
const initI18n = async () => {
  if (isDev) {
    await i18n
      .use(Backend)
      .use(LanguageDetector)
      .use(initReactI18next)
      .init({
        fallbackLng: 'en',
        debug: isDev,
        supportedLngs: ['en', 'fr', 'es', 'ar'],
        nonExplicitSupportedLngs: true,
        load: 'languageOnly',
        interpolation: {
          escapeValue: false,
        },
        backend: {
          loadPath: '/locales/{{lng}}/{{ns}}.json',
        },
        react: {
          useSuspense: false,
        },
      });
  } else {
    // In production, use the preloaded translations
    const enTranslations = (await import('../../public/locales/en/translation.json')).default;
    const frTranslations = (await import('../../public/locales/fr/translation.json')).default;
    const esTranslations = (await import('../../public/locales/es/translation.json')).default;
    const arTranslations = (await import('../../public/locales/ar/translation.json')).default;

    await i18n
      .use(LanguageDetector)
      .use(initReactI18next)
      .init({
        resources: {
          en: { translation: enTranslations },
          fr: { translation: frTranslations },
          es: { translation: esTranslations },
          ar: { translation: arTranslations },
        },
        fallbackLng: 'en',
        supportedLngs: ['en', 'fr', 'es', 'ar'],
        nonExplicitSupportedLngs: true,
        load: 'languageOnly',
        interpolation: {
          escapeValue: false,
        },
        react: {
          useSuspense: false,
        },
      });
  }
};

initI18n().catch(console.error);

export default i18n;

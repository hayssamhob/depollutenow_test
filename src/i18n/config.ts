'use client';

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Simple initialization for client-side only
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'fr', 'es', 'ar'],
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
    resources: {
      en: {
        translation: {
          welcome: "Welcome to Depollute Now",
          // Add more translations as needed
        },
      },
      fr: {
        translation: {
          welcome: "Bienvenue à Depollute Now",
        },
      },
      es: {
        translation: {
          welcome: "Bienvenido a Depollute Now",
        },
      },
      ar: {
        translation: {
          welcome: "مرحبا بكم في Depollute Now",
        },
      },
    },
  });

export default i18n;

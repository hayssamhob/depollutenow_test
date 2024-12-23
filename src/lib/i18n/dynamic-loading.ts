import i18next from 'i18next';

const FALLBACK_LANGUAGE = 'en';

export async function loadTranslations(language: string): Promise<void> {
  try {
    const [common, translation] = await Promise.all([
      import(`@/locales/${language}/common.json`),
      import(`@/locales/${language}/translation.json`)
    ]);

    i18next.addResourceBundle(
      language,
      'common',
      common.default,
      true,
      true
    );

    i18next.addResourceBundle(
      language,
      'translation',
      translation.default,
      true,
      true
    );
  } catch (error) {
    console.error(`Failed to load translations for ${language}:`, error);
    // Fallback to English if loading fails
    if (language !== FALLBACK_LANGUAGE) {
      await loadTranslations(FALLBACK_LANGUAGE);
    }
  }
}

export function preloadTranslations(languages: string[]): Promise<void[]> {
  return Promise.all(languages.map(loadTranslations));
}

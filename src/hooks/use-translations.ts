import { useTranslation } from 'react-i18next';
import { useCallback } from 'react';

export function useTranslations() {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';
  const currentLanguage = i18n.language;

  const changeLanguage = useCallback((lang: string) => {
    i18n.changeLanguage(lang);
  }, [i18n]);

  return {
    t,
    i18n,
    isRTL,
    currentLanguage,
    changeLanguage,
  };
}
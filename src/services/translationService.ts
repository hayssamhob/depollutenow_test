import i18n from 'i18next';
import { Namespace } from '../i18n/config';

type TranslationKey = string;
type TranslationValue = string | Record<string, unknown>;
type Translations = Record<string, TranslationValue>;

class TranslationService {
  private static instance: TranslationService;
  private initialized = false;

  private constructor() {}

  public static getInstance(): TranslationService {
    if (!TranslationService.instance) {
      TranslationService.instance = new TranslationService();
    }
    return TranslationService.instance;
  }

  public async initialize(): Promise<void> {
    if (this.initialized) return;
    
    // Load initial translations
    await this.loadTranslations(i18n.language);
    this.initialized = true;
  }

  public async changeLanguage(lng: string): Promise<void> {
    await i18n.changeLanguage(lng);
    await this.loadTranslations(lng);
  }

  public getCurrentLanguage(): string {
    return i18n.language;
  }

  public async addTranslations(
    namespace: Namespace,
    translations: Translations,
    lng: string = i18n.language
  ): Promise<void> {
    i18n.addResourceBundle(lng, namespace, translations, true, true);
  }

  public getTranslation(key: string, options?: Record<string, unknown>): string {
    const result = i18n.t(key, { ...options, returnObjects: false });
    return typeof result === 'string' ? result : JSON.stringify(result);
  }

  public getTranslationObject<T = unknown>(key: string, options?: Record<string, unknown>): T {
    const result = i18n.t(key, { ...options, returnObjects: true });
    return result as T;
  }

  private async loadTranslations(lng: string): Promise<void> {
    const namespaces = (i18n.options.ns as string[]) || [];
    
    try {
      await Promise.all(
        namespaces.map(ns => 
          i18n.loadNamespaces(ns)
            .then(() => {
              if (import.meta.env.DEV) {
                console.log(`[i18n] Loaded ${ns} namespace for ${lng}`);
              }
            })
            .catch(error => {
              console.error(`[i18n] Failed to load ${ns} namespace for ${lng}:`, error);
            })
        )
      );
    } catch (error) {
      console.error('[i18n] Error loading translations:', error);
    }
  }
}

export default TranslationService.getInstance();

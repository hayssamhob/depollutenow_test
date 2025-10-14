import sanityClient from './sanityClient'

export type SanityTranslationRecord = {
  _id: string
  namespace: string
  key: string
  en?: string
  fr?: string
  es?: string
  ar?: string
}

// Fetch all translation records from Sanity
export async function fetchAllTranslations(): Promise<SanityTranslationRecord[]> {
  const query = `*[_type == "translation"]{ _id, namespace, key, en, fr, es, ar }`
  return sanityClient.fetch(query)
}

// Build i18next resource bundles by language and namespace
export async function buildI18nBundles() {
  const docs = await fetchAllTranslations()
  const bundles: Record<string, Record<string, Record<string, string>>> = {}

  for (const doc of docs) {
    let { namespace, key, en, fr, es, ar } = doc
    if (!namespace || !key) continue

    // Normalize legacy 'translation' namespace by splitting 'ns.key'
    if (namespace === 'translation' && key.includes('.')) {
      const [nsHead, ...rest] = key.split('.')
      if (nsHead && rest.length) {
        namespace = nsHead
        key = rest.join('.')
      }
    }

    // English
    if (en) {
      bundles['en'] ||= {}
      bundles['en'][namespace] ||= {}
      bundles['en'][namespace][key] = en
    }

    // French
    if (fr) {
      bundles['fr'] ||= {}
      bundles['fr'][namespace] ||= {}
      bundles['fr'][namespace][key] = fr
    }

    // Spanish
    if (es) {
      bundles['es'] ||= {}
      bundles['es'][namespace] ||= {}
      bundles['es'][namespace][key] = es
    }

    // Arabic
    if (ar) {
      bundles['ar'] ||= {}
      bundles['ar'][namespace] ||= {}
      bundles['ar'][namespace][key] = ar
    }
  }

  return bundles
}

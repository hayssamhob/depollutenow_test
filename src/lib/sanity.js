import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2023-05-03',
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_API_TOKEN,
})

const builder = imageUrlBuilder(client)

export function urlFor(source) {
  return builder.image(source)
}

// Helper to fetch all translations
let translationsCache = {}
let lastFetch = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

export async function fetchTranslations() {
  const now = Date.now()
  
  // Return cached translations if they're still fresh
  if (now - lastFetch < CACHE_DURATION && Object.keys(translationsCache).length > 0) {
    return translationsCache
  }
  
  try {
    const query = `*[_type == "translation"]{
      key,
      namespace,
      "translations": translations {
        en,
        fr
      }
    }`
    
    const results = await client.fetch(query)
    
    // Transform the data into a more efficient structure
    const newTranslations = {}
    
    results.forEach(item => {
      if (!item.key || !item.translations) return
      
      const namespace = item.namespace || 'common'
      
      if (!newTranslations[namespace]) {
        newTranslations[namespace] = {}
      }
      
      // Add English translations
      if (item.translations.en?.en) {
        if (!newTranslations[namespace].en) newTranslations[namespace].en = {}
        newTranslations[namespace].en[item.key] = item.translations.en.en
      }
      
      // Add French translations
      if (item.translations.fr?.fr) {
        if (!newTranslations[namespace].fr) newTranslations[namespace].fr = {}
        newTranslations[namespace].fr[item.key] = item.translations.fr.fr
      }
    })
    
    // Update cache
    translationsCache = newTranslations
    lastFetch = now
    
    return newTranslations
  } catch (error) {
    console.error('Error fetching translations:', error)
    return translationsCache // Return stale cache if available
  }
}

// Helper function to get a specific translation
export async function getTranslation(key, options = {}) {
  const { 
    namespace = 'common', 
    language = 'en',
    fallback = key.split('.').pop() || key
  } = options
  
  // Make sure translations are loaded
  const translations = await fetchTranslations()
  
  // Try to get the translation
  const translation = translations[namespace]?.[language]?.[key] || 
                     translations[namespace]?.en?.[key] || // Fallback to English
                     fallback
  
  // Handle interpolation if variables are provided
  if (options.vars && typeof translation === 'string') {
    return Object.entries(options.vars).reduce(
      (str, [k, v]) => str.replace(new RegExp(`{{\s*${k}\s*}}`, 'g'), v),
      translation
    )
  }
  
  return translation
}

// Create a React hook for translations
export function useTranslations(namespace = 'common') {
  const [translations, setTranslations] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  
  useEffect(() => {
    let isMounted = true
    
    const loadTranslations = async () => {
      try {
        const data = await fetchTranslations()
        if (isMounted) {
          setTranslations(data[namespace] || {})
          setIsLoading(false)
        }
      } catch (error) {
        console.error('Error loading translations:', error)
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }
    
    loadTranslations()
    
    return () => {
      isMounted = false
    }
  }, [namespace])
  
  const t = (key, options = {}) => {
    const { 
      language = 'en',
      fallback = key.split('.').pop() || key,
      ...vars 
    } = options
    
    // Try to get the translation
    const translation = translations[language]?.[key] || 
                       translations['en']?.[key] || // Fallback to English
                       fallback
    
    // Handle interpolation if variables are provided
    if (Object.keys(vars).length > 0 && typeof translation === 'string') {
      return Object.entries(vars).reduce(
        (str, [k, v]) => str.replace(new RegExp(`{{\s*${k}\s*}}`, 'g'), String(v)),
        translation
      )
    }
    
    return translation
  }
  
  return { t, isLoading, translations }
}

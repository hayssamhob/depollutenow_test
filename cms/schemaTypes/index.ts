// Legacy translation schema (will be migrated)
import translation from './translation'

// Locale field types
import localeString from './objects/localeString'
import localeText from './objects/localeText'
import localeBlockContent from './objects/localeBlockContent'

// Content documents
import heroSection from './documents/heroSection'
import crisisSection from './documents/crisisSection'
import treatySection from './documents/treatySection'
import siteSettings from './documents/siteSettings'

export const schemaTypes = [
  // Locale types (must come first)
  localeString,
  localeText,
  localeBlockContent,
  
  // Content documents
  heroSection,
  crisisSection,
  treatySection,
  siteSettings,
  
  // Legacy (keeping for now during migration)
  translation
]

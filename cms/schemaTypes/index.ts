// Legacy translation schema (will be migrated)
import translation from './translation'

// Locale field types
import localeString from './objects/localeString'
import localeText from './objects/localeText'
import localeBlockContent from './objects/localeBlockContent'

// Content documents
import heroSection from './documents/heroSection'
import crisisSection from './documents/crisisSection'
import crisisStatsSection from './documents/crisisStatsSection'
import treatySection from './documents/treatySection'
import presentationSection from './documents/presentationSection'
import manifestoSection from './documents/manifestoSection'
import featuresSection from './documents/featuresSection'
import ctaSection from './documents/ctaSection'
import siteSettings from './documents/siteSettings'

export const schemaTypes = [
  // Locale types (must come first)
  localeString,
  localeText,
  localeBlockContent,
  
  // Content documents
  heroSection,
  crisisSection,
  crisisStatsSection,
  treatySection,
  presentationSection,
  manifestoSection,
  featuresSection,
  ctaSection,
  siteSettings,
  
  // Legacy (keeping for now during migration)
  translation
]

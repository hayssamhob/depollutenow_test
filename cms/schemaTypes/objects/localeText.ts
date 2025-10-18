import { defineType } from 'sanity'

/**
 * Locale Text - for longer translated text fields (multi-line)
 * Based on Sanity best practices for i18n
 * 
 * Usage in schemas:
 * {
 *   name: 'description',
 *   type: 'localeText'
 * }
 */

const supportedLanguages = [
  { id: 'en', title: 'English', isDefault: true },
  { id: 'fr', title: 'Français' },
  { id: 'es', title: 'Español' },
  { id: 'ar', title: 'العربية' }
]

export default defineType({
  name: 'localeText',
  title: 'Localized Text',
  type: 'object',
  fields: supportedLanguages.map(lang => ({
    name: lang.id,
    title: lang.title,
    type: 'text',
    rows: 4,
    validation: (Rule) => lang.isDefault ? Rule.required() : Rule.optional()
  })),
  preview: {
    select: {
      en: 'en',
      fr: 'fr'
    },
    prepare({ en, fr }) {
      const preview = en || fr || '(No translation)'
      return {
        title: preview.substring(0, 50) + (preview.length > 50 ? '...' : ''),
        subtitle: fr ? 'Translated' : 'Missing translations'
      }
    }
  }
})

import { defineType } from 'sanity'

/**
 * Locale String - for short translated text fields
 * Based on Sanity best practices for i18n
 * 
 * Usage in schemas:
 * {
 *   name: 'title',
 *   type: 'localeString'
 * }
 */

const supportedLanguages = [
  { id: 'en', title: 'English', isDefault: true },
  { id: 'fr', title: 'Français' },
  { id: 'es', title: 'Español' },
  { id: 'ar', title: 'العربية' }
]

export default defineType({
  name: 'localeString',
  title: 'Localized String',
  type: 'object',
  fields: supportedLanguages.map(lang => ({
    name: lang.id,
    title: lang.title,
    type: 'string',
    validation: (Rule) => lang.isDefault ? Rule.required() : Rule.optional()
  })),
  preview: {
    select: {
      en: 'en',
      fr: 'fr'
    },
    prepare({ en, fr }) {
      return {
        title: en || fr || '(No translation)',
        subtitle: fr ? `FR: ${fr}` : 'Missing French translation'
      }
    }
  }
})

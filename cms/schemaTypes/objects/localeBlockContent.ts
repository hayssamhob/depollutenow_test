import { defineType } from 'sanity'

/**
 * Locale Block Content - for rich text with formatting
 * Based on Sanity best practices for i18n
 * 
 * Usage in schemas:
 * {
 *   name: 'content',
 *   type: 'localeBlockContent'
 * }
 */

const supportedLanguages = [
  { id: 'en', title: 'English', isDefault: true },
  { id: 'fr', title: 'Français' },
  { id: 'es', title: 'Español' },
  { id: 'ar', title: 'العربية' }
]

export default defineType({
  name: 'localeBlockContent',
  title: 'Localized Block Content',
  type: 'object',
  fields: supportedLanguages.map(lang => ({
    name: lang.id,
    title: lang.title,
    type: 'array',
    of: [
      {
        type: 'block',
        styles: [
          { title: 'Normal', value: 'normal' },
          { title: 'H1', value: 'h1' },
          { title: 'H2', value: 'h2' },
          { title: 'H3', value: 'h3' },
          { title: 'Quote', value: 'blockquote' }
        ],
        marks: {
          decorators: [
            { title: 'Strong', value: 'strong' },
            { title: 'Emphasis', value: 'em' },
            { title: 'Code', value: 'code' }
          ],
          annotations: [
            {
              name: 'link',
              type: 'object',
              title: 'URL',
              fields: [
                {
                  name: 'href',
                  type: 'url',
                  title: 'URL'
                }
              ]
            }
          ]
        }
      }
    ],
    validation: (Rule) => lang.isDefault ? Rule.required() : Rule.optional()
  })),
  preview: {
    select: {
      en: 'en',
      fr: 'fr'
    },
    prepare({ en, fr }) {
      const hasContent = (en && en.length > 0) || (fr && fr.length > 0)
      return {
        title: hasContent ? 'Rich content' : '(No content)',
        subtitle: fr && fr.length > 0 ? 'Translated' : 'Missing translations'
      }
    }
  }
})

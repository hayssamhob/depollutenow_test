export default {
  name: 'translation',
  title: 'Translation',
  type: 'document',
  fields: [
    {
      name: 'key',
      title: 'Key',
      type: 'string',
      description: 'The translation key (e.g., "home.title")',
      validation: Rule => Rule.required().custom(key => {
        if (typeof key === 'undefined') return true;
        if (!key.includes('.')) {
          return 'Key should be in the format "namespace.key" (e.g., "home.title")';
        }
        return true;
      })
    },
    {
      name: 'namespace',
      title: 'Namespace',
      type: 'string',
      description: 'The namespace this translation belongs to',
      readOnly: true,
      hidden: true,
      initialValue: 'common',
      validation: Rule => Rule.required()
    },
    {
      name: 'translations',
      title: 'Translations',
      type: 'object',
      fields: [
        {
          title: 'English',
          name: 'en',
          type: 'localeText',
          validation: Rule => Rule.required()
        },
        {
          title: 'French',
          name: 'fr',
          type: 'localeText'
        }
        // Add more languages as needed
      ]
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Context or notes about this translation',
      rows: 2
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags'
      }
    }
  ],
  preview: {
    select: {
      title: 'key',
      en: 'translations.en',
      fr: 'translations.fr',
      media: 'image'
    },
    prepare({ title, en, fr }) {
      return {
        title: title || 'Untitled',
        subtitle: `EN: ${en?.en || 'N/A'} | FR: ${fr?.fr || 'N/A'}`
      }
    }
  },
  orderings: [
    {
      title: 'Key',
      name: 'key',
      by: [{ field: 'key', direction: 'asc' }]
    },
    {
      title: 'Namespace',
      name: 'namespace',
      by: [{ field: 'namespace', direction: 'asc' }]
    }
  ]
}

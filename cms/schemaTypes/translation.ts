import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'translation',
  title: 'Translation',
  type: 'document',
  fields: [
    defineField({
      name: 'namespace',
      title: 'Namespace',
      type: 'string',
      description: 'e.g. common, hero, crisis, treaty, nav, auth',
      validation: (Rule) => Rule.required(),
      options: {
        list: [
          {title: 'common', value: 'common'},
          {title: 'hero', value: 'hero'},
          {title: 'crisis', value: 'crisis'},
          {title: 'treaty', value: 'treaty'},
          {title: 'nav', value: 'nav'},
          {title: 'auth', value: 'auth'},
        ],
        layout: 'radio'
      }
    }),
    defineField({
      name: 'key',
      title: 'Key',
      type: 'string',
      description: 'Key inside the namespace (e.g. title, subtitle). Do NOT include namespace here.',
      validation: (Rule) => Rule.required().regex(/^[a-zA-Z0-9_.-]+$/, {name: 'key'})
    }),
    defineField({
      name: 'en',
      title: 'English',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'fr',
      title: 'French',
      type: 'string',
    }),
    defineField({
      name: 'es',
      title: 'Spanish',
      type: 'string',
    }),
    defineField({
      name: 'ar',
      title: 'Arabic',
      type: 'string',
    }),
    defineField({
      name: 'notes',
      title: 'Notes',
      type: 'text',
      rows: 2
    })
  ],
  preview: {
    select: {title: 'key', subtitle: 'namespace', en: 'en', fr: 'fr'},
    prepare({title, subtitle, en, fr}) {
      return {
        title: `${subtitle}.${title}`,
        subtitle: `EN: ${en || '—'} | FR: ${fr || '—'}`
      }
    }
  }
})

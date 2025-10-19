import { defineType, defineField } from 'sanity'

/**
 * CTA Section - Call to action banners
 */

export default defineType({
  name: 'ctaSection',
  title: 'Call-to-Action Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'localeString',
      description: 'Main CTA heading'
    }),
    defineField({
      name: 'buttonText',
      title: 'Button Text',
      type: 'localeString'
    }),
    defineField({
      name: 'buttonLink',
      title: 'Button Link',
      type: 'string',
      description: 'Where the button leads'
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Green', value: 'green' },
          { title: 'Blue', value: 'blue' },
          { title: 'Purple', value: 'purple' },
          { title: 'Red', value: 'red' },
          { title: 'Black', value: 'black' }
        ]
      }
    })
  ],
  preview: {
    select: {
      title: 'title.en',
      subtitle: 'buttonText.en'
    }
  }
})

import { defineType, defineField } from 'sanity'

/**
 * Treaty Section - Information about the depollution treaty
 * 
 * Singleton document
 */

export default defineType({
  name: 'treatySection',
  title: 'Treaty Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'localeString'
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'localeString'
    }),
    defineField({
      name: 'introduction',
      title: 'Introduction',
      type: 'localeText',
      description: 'Opening paragraph about the treaty'
    }),
    defineField({
      name: 'principles',
      title: 'Treaty Principles',
      type: 'array',
      description: 'Key principles of the treaty',
      of: [{
        type: 'object',
        fields: [
          {
            name: 'title',
            title: 'Principle Title',
            type: 'localeString'
          },
          {
            name: 'description',
            title: 'Description',
            type: 'localeText'
          },
          {
            name: 'icon',
            title: 'Icon',
            type: 'string',
            description: 'Lucide icon name (e.g., "Leaf", "Heart", "Globe")',
            options: {
              list: [
                { title: 'Leaf (Nature)', value: 'Leaf' },
                { title: 'Heart (Health)', value: 'Heart' },
                { title: 'Globe (Planet)', value: 'Globe' },
                { title: 'Users (Community)', value: 'Users' },
                { title: 'Target (Goals)', value: 'Target' },
                { title: 'Shield (Protection)', value: 'Shield' }
              ]
            }
          }
        ],
        preview: {
          select: {
            title: 'title.en',
            subtitle: 'description.en'
          }
        }
      }]
    }),
    defineField({
      name: 'signingCallToAction',
      title: 'Signing CTA',
      type: 'object',
      fields: [
        {
          name: 'text',
          title: 'Button Text',
          type: 'localeString'
        },
        {
          name: 'link',
          title: 'Link',
          type: 'string'
        }
      ]
    }),
    defineField({
      name: 'readMoreCallToAction',
      title: 'Read More CTA',
      type: 'object',
      fields: [
        {
          name: 'text',
          title: 'Button Text',
          type: 'localeString'
        },
        {
          name: 'link',
          title: 'Link',
          type: 'string'
        }
      ]
    })
  ],
  preview: {
    select: {
      title: 'title.en'
    }
  }
})

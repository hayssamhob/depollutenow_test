import { defineType, defineField } from 'sanity'

/**
 * Features Section - "Transform Your Impact" / "Learn More"
 */

export default defineType({
  name: 'featuresSection',
  title: 'Features Section ("Transform Your Impact")',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionId',
      title: 'Section ID',
      type: 'string',
      initialValue: 'learn-more',
      description: 'HTML anchor ID for navigation'
    }),
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'localeString',
      description: 'Main heading (e.g., "Transform Your Impact")'
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'localeString',
      description: 'Text below the title'
    }),
    defineField({
      name: 'features',
      title: 'Feature Cards',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          {
            name: 'icon',
            title: 'Icon',
            type: 'string',
            description: 'Lucide icon name',
            options: {
              list: [
                { title: 'Leaf (Environment)', value: 'Leaf' },
                { title: 'Dollar Sign (Money)', value: 'DollarSign' },
                { title: 'Users (Community)', value: 'Users' },
                { title: 'Heart (Health)', value: 'Heart' },
                { title: 'Globe (Planet)', value: 'Globe' },
                { title: 'Recycle', value: 'Recycle' },
                { title: 'Target (Goals)', value: 'Target' }
              ]
            }
          },
          {
            name: 'iconColor',
            title: 'Icon Color Scheme',
            type: 'string',
            options: {
              list: [
                { title: 'Green', value: 'green' },
                { title: 'Blue', value: 'blue' },
                { title: 'Purple', value: 'purple' },
                { title: 'Red', value: 'red' },
                { title: 'Yellow', value: 'yellow' }
              ]
            }
          },
          {
            name: 'title',
            title: 'Feature Title',
            type: 'localeString'
          },
          {
            name: 'description',
            title: 'Description',
            type: 'localeText'
          }
        ],
        preview: {
          select: {
            title: 'title.en',
            subtitle: 'description.en'
          }
        }
      }]
    })
  ],
  preview: {
    select: {
      title: 'title.en'
    }
  }
})

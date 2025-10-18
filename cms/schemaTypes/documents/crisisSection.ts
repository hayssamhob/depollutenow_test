import { defineType, defineField } from 'sanity'

/**
 * Crisis Section - The section explaining the environmental crisis
 * 
 * Singleton document - only one exists
 */

export default defineType({
  name: 'crisisSection',
  title: 'Crisis Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'localeString',
      description: 'Main heading for the crisis section'
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'localeString',
      description: 'Text below the title'
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeText',
      description: 'Longer explanation of the crisis'
    }),
    defineField({
      name: 'statistics',
      title: 'Statistics',
      type: 'array',
      description: 'Key statistics to display',
      of: [{
        type: 'object',
        fields: [
          {
            name: 'number',
            title: 'Number/Stat',
            type: 'string',
            description: 'e.g., "9M", "72%", "+2°C"'
          },
          {
            name: 'label',
            title: 'Label',
            type: 'localeString',
            description: 'What this statistic represents'
          },
          {
            name: 'description',
            title: 'Description',
            type: 'localeText',
            description: 'Optional longer explanation'
          }
        ],
        preview: {
          select: {
            title: 'number',
            subtitle: 'label.en'
          }
        }
      }]
    }),
    defineField({
      name: 'callToAction',
      title: 'Call to Action',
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
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'image',
      options: {
        hotspot: true
      }
    })
  ],
  preview: {
    select: {
      title: 'title.en',
      subtitle: 'subtitle.en'
    }
  }
})

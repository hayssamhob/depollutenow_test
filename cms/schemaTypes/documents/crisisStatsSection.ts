import { defineType, defineField } from 'sanity'

/**
 * Crisis Stats Section - Environmental crisis statistics
 */

export default defineType({
  name: 'crisisStatsSection',
  title: 'Crisis Statistics Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'localeString',
      description: 'e.g., "The Crisis"'
    }),
    defineField({
      name: 'is',
      title: '"Is" Text',
      type: 'localeString',
      description: 'Small text between title and "BIG"'
    }),
    defineField({
      name: 'big',
      title: '"BIG" Text',
      type: 'localeString',
      description: 'Large emphasized word'
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeText',
      description: 'Main description of the crisis'
    }),
    defineField({
      name: 'numbersTitle',
      title: 'Numbers Section Title',
      type: 'localeString',
      description: 'e.g., "The Numbers Speak for Themselves"'
    }),
    defineField({
      name: 'source',
      title: 'Source Link Text',
      type: 'localeString',
      description: 'Text for source links (e.g., "Source")'
    }),
    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          {
            name: 'key',
            title: 'Statistic Key',
            type: 'string',
            description: 'Unique identifier (e.g., "production", "recycling")'
          },
          {
            name: 'value',
            title: 'Value',
            type: 'localeString',
            description: 'The number/stat (e.g., "430M tons")'
          },
          {
            name: 'label',
            title: 'Label',
            type: 'localeString',
            description: 'What the stat represents'
          },
          {
            name: 'sourceUrl',
            title: 'Source URL',
            type: 'url',
            description: 'Link to the data source'
          },
          {
            name: 'icon',
            title: 'Icon',
            type: 'string',
            description: 'Lucide icon name',
            options: {
              list: [
                { title: 'Factory', value: 'Factory' },
                { title: 'Recycle', value: 'Recycle' },
                { title: 'Waves', value: 'Waves' },
                { title: 'Fish', value: 'Fish' },
                { title: 'Scale', value: 'Scale' },
                { title: 'Timer', value: 'Timer' },
                { title: 'Shopping Bag', value: 'ShoppingBag' },
                { title: 'Droplets', value: 'Droplets' },
                { title: 'Thermometer', value: 'Thermometer' }
              ]
            }
          }
        ],
        preview: {
          select: {
            title: 'key',
            subtitle: 'value.en'
          }
        }
      }]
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
      title: 'title.en'
    }
  }
})

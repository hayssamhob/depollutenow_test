import { defineType, defineField } from 'sanity'

/**
 * Hero Section - Main landing section
 * 
 * This is a singleton - only one hero section exists
 * Edit it to update the homepage hero
 */

export default defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Main Title',
      type: 'localeString',
      description: 'The big headline on your homepage',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'subtitles',
      title: 'Rotating Subtitles',
      type: 'object',
      description: 'The three rotating lines under the title',
      fields: [
        {
          name: 'line1',
          title: 'Line 1 (Our Minds)',
          type: 'localeString'
        },
        {
          name: 'line2',
          title: 'Line 2 (Our Bodies)',
          type: 'localeString'
        },
        {
          name: 'line3',
          title: 'Line 3 (Our Planet)',
          type: 'localeString'
        }
      ]
    }),
    defineField({
      name: 'callToAction',
      title: 'Call to Action',
      type: 'localeString',
      description: 'Text shown in large letters (e.g., "NOW!")'
    }),
    defineField({
      name: 'primaryButton',
      title: 'Primary Button',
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
          type: 'string',
          description: 'Where should this button go?'
        }
      ]
    }),
    defineField({
      name: 'secondaryButton',
      title: 'Secondary Button',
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
      subtitle: 'callToAction.en',
      media: 'backgroundImage'
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'Hero Section',
        subtitle: subtitle || 'Homepage hero',
        media
      }
    }
  }
})

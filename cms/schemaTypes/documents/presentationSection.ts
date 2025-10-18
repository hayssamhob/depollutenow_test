import { defineType, defineField } from 'sanity'

/**
 * Presentation Section - Events and calendar
 */

export default defineType({
  name: 'presentationSection',
  title: 'Presentation & Events Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'localeString'
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localeText'
    }),
    defineField({
      name: 'viewAll',
      title: 'View All Events Link Text',
      type: 'localeString'
    }),
    defineField({
      name: 'whatsappCta',
      title: 'WhatsApp Call-to-Action',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'localeString'
        },
        {
          name: 'subtitle',
          title: 'Subtitle',
          type: 'localeText'
        },
        {
          name: 'button',
          title: 'Button Text',
          type: 'localeString'
        },
        {
          name: 'phoneNumber',
          title: 'WhatsApp Phone Number',
          type: 'string',
          description: 'Format: 212605625519 (country code + number)'
        },
        {
          name: 'defaultMessage',
          title: 'Default Message',
          type: 'localeText',
          description: 'Pre-filled message when user clicks'
        }
      ]
    }),
    defineField({
      name: 'hostEventCta',
      title: 'Host Your Own Event',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'localeString'
        },
        {
          name: 'button',
          title: 'Button Text',
          type: 'localeString'
        },
        {
          name: 'email',
          title: 'Contact Email',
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

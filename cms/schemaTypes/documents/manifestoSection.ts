import { defineType, defineField } from 'sanity'

/**
 * Manifesto Section - "We Are the Solution" / "Cash Your Trash"
 * This is the main value proposition section
 */

export default defineType({
  name: 'manifestoSection',
  title: 'Manifesto Section ("We Are the Solution")',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Main Title',
      type: 'localeString',
      description: 'e.g., "We Are the Solution"'
    }),
    defineField({
      name: 'intro',
      title: 'Introduction',
      type: 'object',
      fields: [
        {
          name: 'part1',
          title: 'Part 1',
          type: 'localeText'
        },
        {
          name: 'citizensTitle',
          title: 'Citizens Highlight',
          type: 'localeString'
        },
        {
          name: 'part2',
          title: 'Part 2',
          type: 'localeText'
        }
      ]
    }),
    defineField({
      name: 'callToAction',
      title: 'Call to Action Text',
      type: 'object',
      fields: [
        {
          name: 'part1',
          title: 'Part 1',
          type: 'localeString'
        },
        {
          name: 'planet',
          title: 'Planet (highlighted)',
          type: 'localeString'
        },
        {
          name: 'part2',
          title: 'Part 2',
          type: 'localeString'
        },
        {
          name: 'now',
          title: 'Now (highlighted)',
          type: 'localeString'
        },
        {
          name: 'part3',
          title: 'Part 3',
          type: 'localeString'
        },
        {
          name: 'wealth',
          title: 'Wealth (highlighted)',
          type: 'localeString'
        },
        {
          name: 'end',
          title: 'Ending',
          type: 'localeString'
        }
      ]
    }),
    defineField({
      name: 'video',
      title: 'Video Section',
      type: 'object',
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'localeString',
          description: 'e.g., "We Can Be the Change the World Needs"'
        },
        {
          name: 'now',
          title: 'Now!',
          type: 'localeString'
        },
        {
          name: 'mainHeadline',
          title: 'Main Headline',
          type: 'object',
          fields: [
            { name: 'we', title: 'We', type: 'localeString' },
            { name: 'cash', title: 'Cash', type: 'localeString' },
            { name: 'trash', title: 'Trash', type: 'localeString' },
            { name: 'now', title: 'NOW!', type: 'localeString' }
          ]
        }
      ]
    }),
    defineField({
      name: 'joinSection',
      title: 'Join Us Section',
      type: 'object',
      fields: [
        {
          name: 'text',
          title: 'Text',
          type: 'localeText'
        },
        {
          name: 'button',
          title: 'Button Text',
          type: 'localeString'
        }
      ]
    }),
    defineField({
      name: 'civilSociety',
      title: 'Civil Society Section',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'localeString'
        },
        {
          name: 'intro',
          title: 'Introduction',
          type: 'object',
          fields: [
            { name: 'part1', title: 'Part 1', type: 'localeText' },
            { name: 'highlight1', title: 'Highlight 1', type: 'localeString' },
            { name: 'part2', title: 'Part 2', type: 'localeText' },
            { name: 'highlight2', title: 'Highlight 2', type: 'localeString' },
            { name: 'part3', title: 'Part 3', type: 'localeText' },
            { name: 'highlight3', title: 'Highlight 3', type: 'localeString' },
            { name: 'part4', title: 'Part 4', type: 'localeText' },
            { name: 'highlight4', title: 'Highlight 4', type: 'localeString' },
            { name: 'part5', title: 'Part 5', type: 'localeText' }
          ]
        },
        {
          name: 'features',
          title: 'Features',
          type: 'object',
          fields: [
            {
              name: 'funding',
              title: 'Funding Feature',
              type: 'localeString'
            },
            {
              name: 'blockchain',
              title: 'Blockchain Feature',
              type: 'localeString'
            },
            {
              name: 'responsibility',
              title: 'Responsibility Feature',
              type: 'localeString'
            },
            {
              name: 'prosperity',
              title: 'Prosperity Feature',
              type: 'localeString'
            }
          ]
        }
      ]
    }),
    defineField({
      name: 'vision',
      title: 'Vision Section',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'localeString'
        },
        {
          name: 'points',
          title: 'Vision Points',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              {
                name: 'text',
                title: 'Point Text',
                type: 'localeText'
              }
            ]
          }]
        },
        {
          name: 'action',
          title: 'Action Section',
          type: 'object',
          fields: [
            {
              name: 'text',
              title: 'Text',
              type: 'localeText'
            },
            {
              name: 'tagline',
              title: 'Tagline',
              type: 'localeString'
            }
          ]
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

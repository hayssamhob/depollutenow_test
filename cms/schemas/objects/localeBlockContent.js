import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'localeBlockContent',
  title: 'Locale Block Content',
  type: 'object',
  fields: [
    {
      title: 'English',
      name: 'en',
      type: 'blockContent',
    },
    {
      title: 'French',
      name: 'fr',
      type: 'blockContent',
    },
    // Add more languages as needed
  ],
  options: {
    collapsible: true,
    collapsed: true,
  },
})

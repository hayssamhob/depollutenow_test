export default {
  name: 'localeText',
  type: 'object',
  title: 'Locale Text',
  fields: [
    {
      title: 'English',
      name: 'en',
      type: 'text',
      rows: 3,
    },
    {
      title: 'French',
      name: 'fr',
      type: 'text',
      rows: 3,
    },
    // Add more languages as needed
  ],
  options: {
    collapsible: true,
    collapsed: true,
  },
}

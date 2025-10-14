// First, we must import the schema creator
import createSchema from 'part:@sanity/base/schema-creator'
import schemaTypes from 'all:part:@sanity/base/schema-type'

// Import document types
import translation from './documents/translation'

// Import object types
import localeString from './objects/localeString'
import localeText from './objects/localeText'
import localeBlockContent from './objects/localeBlockContent'

// Then we give our schema to the builder and provide the result to Sanity
export default createSchema({
  name: 'default',
  types: schemaTypes.concat([
    // Documents
    translation,
    
    // Objects
    localeString,
    localeText,
    localeBlockContent,
  ]),
  templates: (prev) => [
    ...prev,
    {
      id: 'translation',
      title: 'Translation',
      schemaType: 'translation',
      value: { _type: 'translation' }
    }
  ]
})

import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'
import {documentInternationalization} from '@sanity/document-internationalization'

export default defineConfig({
  name: 'depollute-cms',
  title: 'Depollute Now CMS',
  projectId: 'zlmud7gz',
  dataset: 'production',
  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // Add a visual divider
            S.divider(),
            
            // Translations
            S.listItem()
              .title('Translations')
              .child(
                S.documentList()
                  .title('Translations')
                  .filter('_type == "translation"')
                  .child((documentId) =>
                    S.document()
                      .documentId(documentId)
                      .schemaType('translation')
                  )
              ),
              
            // Add a divider
            S.divider(),
            
            // All other document types
            ...S.documentTypeListItems().filter(
              (listItem) => !['translation'].includes(listItem.getId() || '')
            ),
          ]),
    }),
    visionTool(),
    documentInternationalization({
      supportedLanguages: [
        {id: 'en', title: 'English'},
        {id: 'fr', title: 'Français'},
      ],
      schemaTypes: ['page','heroSection','presentationSection','treatySection'],
    }),
  ],
  schema: {
    types: schemaTypes,
  },
})

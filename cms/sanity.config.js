import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { presentationTool } from '@sanity/presentation'
import { schemaTypes } from './schemaTypes'

/**
 * Custom desk structure for better organization
 * Following Sanity best practices for content management
 */
const deskStructure = (S) =>
  S.list()
    .title('Content Management')
    .items([
      // Homepage Sections (Singletons)
      S.listItem()
        .title('🏠 Homepage')
        .child(
          S.list()
            .title('Homepage Sections')
            .items([
              S.listItem()
                .title('Hero Section')
                .icon(() => '🎯')
                .child(
                  S.document()
                    .schemaType('heroSection')
                    .documentId('heroSection')
                ),
              S.listItem()
                .title('Crisis Section')
                .icon(() => '🌍')
                .child(
                  S.document()
                    .schemaType('crisisSection')
                    .documentId('crisisSection')
                ),
              S.listItem()
                .title('Crisis Statistics')
                .icon(() => '📊')
                .child(
                  S.document()
                    .schemaType('crisisStatsSection')
                    .documentId('crisisStatsSection')
                ),
              S.listItem()
                .title('Manifesto ("We Are Solution")')
                .icon(() => '💪')
                .child(
                  S.document()
                    .schemaType('manifestoSection')
                    .documentId('manifestoSection')
                ),
              S.listItem()
                .title('Treaty Section')
                .icon(() => '📜')
                .child(
                  S.document()
                    .schemaType('treatySection')
                    .documentId('treatySection')
                ),
              S.listItem()
                .title('Presentation & Events')
                .icon(() => '📅')
                .child(
                  S.document()
                    .schemaType('presentationSection')
                    .documentId('presentationSection')
                ),
              S.listItem()
                .title('Features Section')
                .icon(() => '⭐')
                .child(
                  S.document()
                    .schemaType('featuresSection')
                    .documentId('featuresSection')
                ),
              S.listItem()
                .title('CTA Section')
                .icon(() => '🎯')
                .child(
                  S.document()
                    .schemaType('ctaSection')
                    .documentId('ctaSection')
                ),
            ])
        ),

      S.divider(),

      // Site Settings (Singleton)
      S.listItem()
        .title('⚙️ Site Settings')
        .icon(() => '⚙️')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
        ),

      S.divider(),

      // Legacy Translations (during migration)
      S.listItem()
        .title('🔧 Legacy Translations')
        .icon(() => '🔧')
        .child(
          S.documentList()
            .title('Legacy Translations')
            .filter('_type == "translation"')
        ),
    ])

export default defineConfig({
  name: 'depollute-cms',
  title: 'Depollute Now CMS',
  projectId: 'zlmud7gz',
  dataset: 'production',
  plugins: [
    deskTool({
      structure: deskStructure
    }),
    presentationTool({
      previewUrl: {
        origin: typeof window !== 'undefined' && window.location.hostname === 'localhost' 
          ? 'http://localhost:5173' 
          : 'https://depollute.now',
        draftMode: {
          enable: '/api/draft',
        },
      },
      locate: (params, context) => {
        // Map Sanity documents to website URLs for visual editing
        const { documentType, documentId } = params;
        
        // All homepage sections go to the homepage
        if (['heroSection', 'crisisSection', 'crisisStatsSection', 'manifestoSection', 
             'treatySection', 'presentationSection', 'featuresSection', 'ctaSection'].includes(documentType)) {
          return {
            locations: [
              {
                title: 'Homepage',
                href: '/',
              },
            ],
          };
        }
        
        // Site settings can be edited on any page
        if (documentType === 'siteSettings') {
          return {
            locations: [
              {
                title: 'Site Settings (visible everywhere)',
                href: '/',
              },
            ],
          };
        }
        
        return null;
      },
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})

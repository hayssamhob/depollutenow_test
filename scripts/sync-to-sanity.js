const { createClient } = require('@sanity/client');
const fs = require('fs');
const path = require('path');
const glob = require('glob');

const client = createClient({
  projectId: 'zlmud7gz',
  dataset: 'production',
  token: process.env.SANITY_AUTH_TOKEN,
  useCdn: false,
  apiVersion: '2024-01-01'
});

async function syncToSanity() {
  console.log('🔄 Syncing local translations to Sanity...\n');

  const localesDir = path.join(__dirname, '../public/locales/en');
  const translationFiles = glob.sync(`${localesDir}/*.json`);
  
  const syncReport = {
    updated: [],
    created: [],
    errors: []
  };

  for (const file of translationFiles) {
    const namespace = path.basename(file, '.json');
    const translations = JSON.parse(fs.readFileSync(file, 'utf8'));
    
    console.log(`📝 Processing namespace: ${namespace}`);

    try {
      const query = `*[_type == "translation" && namespace == $namespace][0]`;
      const existing = await client.fetch(query, { namespace });

      const translationDoc = {
        _type: 'translation',
        namespace,
        en: {},
        fr: {},
        es: {},
        ar: {}
      };

      if (existing) {
        translationDoc._id = existing._id;
        translationDoc._rev = existing._rev;
        translationDoc.fr = existing.fr || {};
        translationDoc.es = existing.es || {};
        translationDoc.ar = existing.ar || {};
      } else {
        translationDoc._id = `translation.${namespace}`;
      }

      function flattenKeys(obj, prefix = '') {
        let result = {};
        for (const [key, value] of Object.entries(obj)) {
          const fullKey = prefix ? `${prefix}.${key}` : key;
          if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
            Object.assign(result, flattenKeys(value, fullKey));
          } else {
            result[fullKey] = value;
          }
        }
        return result;
      }

      const flatTranslations = flattenKeys(translations);
      translationDoc.en = flatTranslations;

      const result = await client.createOrReplace(translationDoc);
      
      if (existing) {
        syncReport.updated.push({ namespace, keys: Object.keys(flatTranslations).length });
        console.log(`✅ Updated ${namespace}: ${Object.keys(flatTranslations).length} keys`);
      } else {
        syncReport.created.push({ namespace, keys: Object.keys(flatTranslations).length });
        console.log(`✨ Created ${namespace}: ${Object.keys(flatTranslations).length} keys`);
      }
    } catch (error) {
      syncReport.errors.push({ namespace, error: error.message });
      console.error(`❌ Error syncing ${namespace}:`, error.message);
    }
  }

  const reportPath = path.join(__dirname, '../sanity-sync-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(syncReport, null, 2));

  console.log('\n📊 Sync Report:');
  console.log(`   Created: ${syncReport.created.length}`);
  console.log(`   Updated: ${syncReport.updated.length}`);
  console.log(`   Errors: ${syncReport.errors.length}`);
  console.log(`   Report saved to: sanity-sync-report.json\n`);

  return syncReport;
}

if (require.main === module) {
  if (!process.env.SANITY_AUTH_TOKEN) {
    console.error('❌ SANITY_AUTH_TOKEN environment variable is required');
    console.log('   Get your token from: https://sanity.io/manage');
    process.exit(1);
  }

  syncToSanity()
    .then(() => process.exit(0))
    .catch(error => {
      console.error('❌ Fatal error:', error);
      process.exit(1);
    });
}

module.exports = { syncToSanity };

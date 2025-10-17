const { createClient } = require('@sanity/client');
const fs = require('fs');
const path = require('path');
const glob = require('glob');

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID || 'zlmud7gz',
  dataset: process.env.SANITY_DATASET || 'production',
  token: process.env.SANITY_AUTH_TOKEN,
  useCdn: false,
  apiVersion: '2024-01-01'
});

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  if (!process.env.SANITY_AUTH_TOKEN) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'SANITY_AUTH_TOKEN not configured' })
    };
  }

  try {
    const localesDir = path.join(process.cwd(), 'public', 'locales');
    const languages = ['en', 'fr', 'es', 'ar'];
    const syncReport = { updated: [], created: [], errors: [] };

    const namespaceFiles = glob.sync(`${localesDir}/en/*.json`);

    for (const file of namespaceFiles) {
      const namespace = path.basename(file, '.json');
      
      try {
        const translationDoc = {
          _type: 'translation',
          namespace,
          en: {},
          fr: {},
          es: {},
          ar: {}
        };

        for (const lang of languages) {
          const langFile = path.join(localesDir, lang, `${namespace}.json`);
          if (fs.existsSync(langFile)) {
            const content = JSON.parse(fs.readFileSync(langFile, 'utf8'));
            translationDoc[lang] = flattenKeys(content);
          }
        }

        const query = `*[_type == "translation" && namespace == $namespace][0]`;
        const existing = await client.fetch(query, { namespace });

        if (existing) {
          translationDoc._id = existing._id;
          translationDoc._rev = existing._rev;
        } else {
          translationDoc._id = `translation.${namespace}`;
        }

        await client.createOrReplace(translationDoc);

        if (existing) {
          syncReport.updated.push(namespace);
        } else {
          syncReport.created.push(namespace);
        }
      } catch (error) {
        syncReport.errors.push({ namespace, error: error.message });
      }
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: true,
        message: 'Sync to Sanity completed',
        report: syncReport
      })
    };
  } catch (error) {
    console.error('Error syncing to Sanity:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error', details: error.message })
    };
  }
};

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

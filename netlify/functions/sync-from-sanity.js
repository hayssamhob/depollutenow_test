const { createClient } = require('@sanity/client');
const fs = require('fs');
const path = require('path');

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
    const query = `*[_type == "translation"]{ namespace, en, fr, es, ar }`;
    const translations = await client.fetch(query);

    const syncReport = { updated: [], created: [], errors: [] };
    const localesDir = path.join(process.cwd(), 'public', 'locales');

    for (const translation of translations) {
      const { namespace, en, fr, es, ar } = translation;

      try {
        const languages = { en, fr, es, ar };

        for (const [lang, content] of Object.entries(languages)) {
          if (!content || Object.keys(content).length === 0) continue;

          const langDir = path.join(localesDir, lang);
          if (!fs.existsSync(langDir)) {
            fs.mkdirSync(langDir, { recursive: true });
          }

          const filePath = path.join(langDir, `${namespace}.json`);
          
          let existingTranslations = {};
          if (fs.existsSync(filePath)) {
            try {
              existingTranslations = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            } catch (error) {
              console.warn(`Could not parse existing ${lang}/${namespace}.json`);
            }
          }

          const mergedTranslations = { ...existingTranslations, ...unflattenKeys(content) };

          fs.writeFileSync(
            filePath,
            JSON.stringify(mergedTranslations, null, 2) + '\n',
            'utf8'
          );

          if (fs.existsSync(filePath)) {
            syncReport.updated.push(`${lang}/${namespace}`);
          } else {
            syncReport.created.push(`${lang}/${namespace}`);
          }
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
        message: 'Sync from Sanity completed',
        report: syncReport
      })
    };
  } catch (error) {
    console.error('Error syncing from Sanity:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error', details: error.message })
    };
  }
};

function unflattenKeys(obj) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    const keys = key.split('.');
    let current = result;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
  }
  return result;
}

const fs = require('fs');
const path = require('path');

// This function uses MyMemory Translation API (FREE - no API key needed!)
// Limits: 1000 requests/day, perfect for translation needs
const languageCodes = {
  fr: 'fr-FR',
  es: 'es-ES',
  ar: 'ar-SA'
};

async function translateWithMyMemory(text, targetLang) {
  // MyMemory API - completely free, no API key needed
  const langPair = `en|${languageCodes[targetLang]}`;
  const encodedText = encodeURIComponent(text);
  const url = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=${langPair}`;

  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Translation API error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.responseStatus === 200 && data.responseData) {
      return data.responseData.translatedText;
    } else {
      throw new Error('Translation failed');
    }
  } catch (error) {
    console.error('MyMemory API error:', error);
    // Fallback: return text with language prefix for manual editing
    return `[${targetLang.toUpperCase()}] ${text}`;
  }
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { translations } = JSON.parse(event.body);

    if (!Array.isArray(translations) || translations.length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid translations array' })
      };
    }

    const results = [];

    // Translate each item
    for (const item of translations) {
      const { namespace, key, lang, sourceText } = item;

      if (!namespace || !key || !lang || !sourceText) {
        continue;
      }

      try {
        const translation = await translateWithMyMemory(sourceText, lang);

        // Update the local JSON file
        const filePath = path.join(process.cwd(), 'public', 'locales', lang, `${namespace}.json`);
        
        let translationsData = {};
        if (fs.existsSync(filePath)) {
          translationsData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }

        // Set nested key
        const keys = key.split('.');
        let current = translationsData;
        for (let i = 0; i < keys.length - 1; i++) {
          if (!current[keys[i]]) {
            current[keys[i]] = {};
          }
          current = current[keys[i]];
        }
        current[keys[keys.length - 1]] = translation;

        // Write back to file
        const dirPath = path.dirname(filePath);
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
        }
        fs.writeFileSync(filePath, JSON.stringify(translationsData, null, 2) + '\n');

        results.push({
          namespace,
          key,
          lang,
          translation,
          success: true
        });

      } catch (error) {
        console.error(`Error translating ${namespace}.${key} to ${lang}:`, error);
        results.push({
          namespace,
          key,
          lang,
          error: error.message,
          success: false
        });
      }
    }

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: true,
        translated: results.filter(r => r.success),
        failed: results.filter(r => !r.success),
        total: results.length
      })
    };
  } catch (error) {
    console.error('Error in auto-translate function:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Internal server error',
        details: error.message
      })
    };
  }
};

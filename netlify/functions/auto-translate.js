const fs = require('fs');
const path = require('path');

// This function uses OpenAI for translation
// Set OPENAI_API_KEY in your Netlify environment variables
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const languageNames = {
  fr: 'French',
  es: 'Spanish',
  ar: 'Arabic'
};

async function translateWithOpenAI(text, targetLang) {
  if (!OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY not configured');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are a professional translator. Translate the given text to ${languageNames[targetLang]}. Only return the translated text, nothing else. Preserve any HTML tags, variables like {{name}}, and maintain the same tone and style.`
        },
        {
          role: 'user',
          content: text
        }
      ],
      temperature: 0.3,
      max_tokens: 500
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content.trim();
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
        const translation = await translateWithOpenAI(sourceText, lang);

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

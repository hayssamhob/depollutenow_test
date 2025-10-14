module.exports = {
  contextSeparator: '_',  // Key separator for nested keys
  createOldCatalogs: false,  // Don't create old catalogs
  defaultNamespace: 'translation',
  defaultValue: '',  // Empty string as default value
  indentation: 2,  // Indentation for output files
  keepRemoved: false,  // Remove obsolete keys
  keySeparator: '.',  // Key separator in translation keys
  lexers: {
    ts: ['JavascriptLexer'],
    tsx: ['JsxLexer'],
    default: ['JavascriptLexer']
  },
  lineEnding: 'auto',
  locales: ['en', 'fr', 'es', 'ar'],  // Supported languages
  namespaceSeparator: ':',
  output: 'public/locales/$LOCALE/$NAMESPACE.json',
  input: ['src/**/*.{ts,tsx}'],  // Where to look for translation keys
  sort: true,
  useKeysAsDefaultValue: true,  // Use key as default value
  verbose: true
};

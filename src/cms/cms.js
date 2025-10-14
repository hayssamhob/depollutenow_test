import CMS from 'netlify-cms-app';
import { fr } from 'netlify-cms-locales';

// Import the Netlify CMS configuration
import config from '../public/admin/config.yml';

// Initialize the CMS with the configuration
CMS.init({
  config
});

// Add the French locale
CMS.registerLocale('fr', fr);

// Log a message when the CMS is initialized
CMS.registerEventListener({
  name: 'prePublish',
  handler: ({ entry }) => {
    console.log(`Publishing ${entry.get('slug')}...`);
  },
});

// Log a message when the CMS is initialized
console.log('Netlify CMS is ready! 🚀');

import { defineType, defineField } from 'sanity'

/**
 * Site Settings - Global UI strings and configuration
 * 
 * Singleton document for site-wide text elements
 */

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    {
      name: 'navigation',
      title: 'Navigation'
    },
    {
      name: 'forms',
      title: 'Forms & Buttons'
    },
    {
      name: 'auth',
      title: 'Authentication'
    },
    {
      name: 'common',
      title: 'Common UI'
    }
  ],
  fields: [
    // Navigation
    defineField({
      name: 'navHome',
      title: 'Nav: Home',
      type: 'localeString',
      group: 'navigation'
    }),
    defineField({
      name: 'navAbout',
      title: 'Nav: About',
      type: 'localeString',
      group: 'navigation'
    }),
    defineField({
      name: 'navTreaty',
      title: 'Nav: Treaty',
      type: 'localeString',
      group: 'navigation'
    }),
    defineField({
      name: 'navDashboard',
      title: 'Nav: Dashboard',
      type: 'localeString',
      group: 'navigation'
    }),
    defineField({
      name: 'navSignIn',
      title: 'Nav: Sign In',
      type: 'localeString',
      group: 'navigation'
    }),
    defineField({
      name: 'navSignOut',
      title: 'Nav: Sign Out',
      type: 'localeString',
      group: 'navigation'
    }),
    
    // Buttons & Forms
    defineField({
      name: 'buttonJoin',
      title: 'Button: Join the Movement',
      type: 'localeString',
      group: 'forms'
    }),
    defineField({
      name: 'buttonLearnMore',
      title: 'Button: Learn More',
      type: 'localeString',
      group: 'forms'
    }),
    defineField({
      name: 'buttonSubmit',
      title: 'Button: Submit',
      type: 'localeString',
      group: 'forms'
    }),
    defineField({
      name: 'buttonCancel',
      title: 'Button: Cancel',
      type: 'localeString',
      group: 'forms'
    }),
    defineField({
      name: 'buttonSave',
      title: 'Button: Save',
      type: 'localeString',
      group: 'forms'
    }),
    
    // Auth
    defineField({
      name: 'authSignIn',
      title: 'Sign In',
      type: 'localeString',
      group: 'auth'
    }),
    defineField({
      name: 'authSignUp',
      title: 'Sign Up',
      type: 'localeString',
      group: 'auth'
    }),
    defineField({
      name: 'authEmail',
      title: 'Email Label',
      type: 'localeString',
      group: 'auth'
    }),
    defineField({
      name: 'authPassword',
      title: 'Password Label',
      type: 'localeString',
      group: 'auth'
    }),
    defineField({
      name: 'authForgotPassword',
      title: 'Forgot Password',
      type: 'localeString',
      group: 'auth'
    }),
    
    // Common
    defineField({
      name: 'commonLoading',
      title: 'Loading...',
      type: 'localeString',
      group: 'common'
    }),
    defineField({
      name: 'commonError',
      title: 'Error',
      type: 'localeString',
      group: 'common'
    }),
    defineField({
      name: 'commonSuccess',
      title: 'Success',
      type: 'localeString',
      group: 'common'
    }),
    defineField({
      name: 'commonReadMore',
      title: 'Read More',
      type: 'localeString',
      group: 'common'
    }),
    defineField({
      name: 'commonShareMessage',
      title: 'Share Message',
      type: 'localeText',
      description: 'Default message when sharing on social media',
      group: 'common'
    })
  ],
  preview: {
    prepare() {
      return {
        title: 'Site Settings',
        subtitle: 'Global UI strings and configuration'
      }
    }
  }
})

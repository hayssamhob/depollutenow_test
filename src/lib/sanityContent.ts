/**
 * Sanity Content Fetching - New Structured Approach
 * 
 * Fetches content from the new structured Sanity schemas
 * instead of flat translation documents.
 */

import { sanityClient } from './sanityClient'

// Fetch Hero Section
export async function fetchHeroSection() {
  const query = `*[_type == "heroSection" && _id == "heroSection"][0]{
    title,
    subtitles,
    callToAction,
    primaryButton,
    secondaryButton,
    backgroundImage
  }`
  
  return sanityClient.fetch(query)
}

// Fetch Crisis Stats Section
export async function fetchCrisisStatsSection() {
  const query = `*[_type == "crisisStatsSection" && _id == "crisisStatsSection"][0]{
    title,
    is,
    big,
    description,
    numbersTitle,
    source,
    stats[]{
      key,
      value,
      label,
      icon,
      sourceUrl
    },
    backgroundImage
  }`
  
  return sanityClient.fetch(query)
}

// Fetch Crisis Section
export async function fetchCrisisSection() {
  const query = `*[_type == "crisisSection" && _id == "crisisSection"][0]{
    title,
    subtitle,
    description,
    statistics[]{
      number,
      label,
      description
    },
    callToAction,
    backgroundImage
  }`
  
  return sanityClient.fetch(query)
}

// Fetch Treaty Section
export async function fetchTreatySection() {
  const query = `*[_type == "treatySection" && _id == "treatySection"][0]{
    title,
    subtitle,
    introduction,
    principles[]{
      title,
      description,
      icon
    },
    signingCallToAction,
    readMoreCallToAction
  }`
  
  return sanityClient.fetch(query)
}

// Fetch Presentation Section
export async function fetchPresentationSection() {
  const query = `*[_type == "presentationSection" && _id == "presentationSection"][0]{
    title,
    description,
    viewAll,
    whatsappCta{
      title,
      subtitle,
      button,
      phoneNumber,
      defaultMessage
    },
    hostEventCta{
      title,
      button,
      email
    }
  }`
  
  return sanityClient.fetch(query)
}

// Fetch Manifesto Section
export async function fetchManifestoSection() {
  const query = `*[_type == "manifestoSection" && _id == "manifestoSection"][0]{
    title,
    intro,
    callToAction,
    video,
    joinSection,
    civilSociety,
    vision
  }`
  
  return sanityClient.fetch(query)
}

// Fetch Site Settings
export async function fetchSiteSettings() {
  const query = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
    navHome,
    navAbout,
    navTreaty,
    navDashboard,
    navSignIn,
    navSignOut,
    buttonJoin,
    buttonLearnMore,
    buttonSubmit,
    buttonCancel,
    buttonSave,
    authSignIn,
    authSignUp,
    authEmail,
    authPassword,
    authForgotPassword,
    commonLoading,
    commonError,
    commonSuccess,
    commonReadMore,
    commonShareMessage
  }`
  
  return sanityClient.fetch(query)
}

// Fetch all content at once (for server-side rendering or build time)
export async function fetchAllContent() {
  return {
    hero: await fetchHeroSection(),
    crisisStats: await fetchCrisisStatsSection(),
    crisis: await fetchCrisisSection(),
    treaty: await fetchTreatySection(),
    presentation: await fetchPresentationSection(),
    manifesto: await fetchManifestoSection(),
    siteSettings: await fetchSiteSettings()
  }
}

// Helper to get locale value based on current language
export function getLocaleValue(
  localeObject: any,
  language: string = 'en',
  fallback: string = ''
): string {
  if (!localeObject) return fallback
  return localeObject[language] || localeObject.en || fallback
}

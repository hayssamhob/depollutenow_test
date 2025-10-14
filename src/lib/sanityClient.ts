import { createClient } from '@sanity/client'

// Use Vite env vars (exposed to client when prefixed with VITE_)
let projectId = import.meta.env.VITE_SANITY_PROJECT_ID as string | undefined
let dataset = (import.meta.env.VITE_SANITY_DATASET as string | undefined) || 'production'

// Safe defaults for local dev if env vars missing
if (!projectId) {
  projectId = 'zlmud7gz'
}

if (!projectId) {
  // Non-fatal in dev; log to help configuration
  console.warn('[Sanity] VITE_SANITY_PROJECT_ID is not set')
}

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion: '2025-01-01',
  useCdn: true,
})

export default sanityClient

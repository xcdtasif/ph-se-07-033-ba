import { PROPERTY_IMAGES } from "./property-images.js"

// Shared placeholder photo, hosted on UploadThing. The frontend shows it when a photo fails to load
export const PLACEHOLDER_IMAGE_URL =
  "https://o3vpd4m2kj.ufs.sh/f/PYLoyXR9oc720G4pCrhANkzH7hFodjsXCu3UOx2r8n1LDR5G"

// Every photo seeded properties use. Never delete these files, a reseed needs them again
export const SEED_IMAGE_URLS = new Set([
  PLACEHOLDER_IMAGE_URL,
  ...Object.values(PROPERTY_IMAGES).flat(),
])

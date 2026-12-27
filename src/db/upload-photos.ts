import { readFile, writeFile } from "fs/promises"
import path from "path"

import { UPLOAD_URL_PREFIX, utapi } from "../lib/uploadthing.js"
import { PROPERTY_IMAGES } from "../modules/upload/property-images.js"
import { logCount } from "./utils/log-count.js"

type PhotoSource = { property: string; photos: { file: string }[] }

const PHOTOS_DIR = path.join(process.cwd(), "assets/property-photos")
const OUTPUT_FILE = path.join(process.cwd(), "src/modules/upload/property-images.ts")

const saveImages = async (images: Record<string, string[]>) => {
  const entries = Object.entries(images).map(([property, urls]) => {
    const lines = urls.map((url) => `    ${JSON.stringify(url)},\n`).join("")
    return `  ${JSON.stringify(property)}: [\n${lines}  ],\n`
  })

  await writeFile(
    OUTPUT_FILE,
    "// Written by `npm run db:upload-photos`, don't edit by hand. Each seeded property's own photos.\n" +
      `export const PROPERTY_IMAGES: Record<string, string[]> = {\n${entries.join("")}}\n`,
  )
}

/*
Uploads one property's photos. If any of them fails, the others are deleted again, so a
repeated run doesn't leave orphaned files behind.
*/
const uploadPhotos = async (photos: PhotoSource["photos"]) => {
  const files = await Promise.all(
    photos.map(
      async ({ file }) =>
        new File([await readFile(path.join(PHOTOS_DIR, file))], file, { type: "image/webp" }),
    ),
  )
  const results = await utapi.uploadFiles(files, { concurrency: files.length })
  const keys = results.flatMap(({ data }) => (data ? [data.key] : []))
  const failed = results.find(({ error }) => error)

  if (failed) {
    if (keys.length > 0) await utapi.deleteFiles(keys)
    throw new Error(failed.error?.message)
  }

  return keys.map((key) => `${UPLOAD_URL_PREFIX}${key}`)
}

// Saved after every property, so a run that stops halfway continues where it left off
const uploadAll = async () => {
  const sources = JSON.parse(
    await readFile(path.join(PHOTOS_DIR, "sources.json"), "utf8"),
  ) as PhotoSource[]
  const images = { ...PROPERTY_IMAGES }
  const missing = sources.filter(({ property }) => !images[property])

  for (const [index, { property, photos }] of missing.entries()) {
    images[property] = await uploadPhotos(photos)
    await saveImages(images)
    console.log(`${index + 1}/${missing.length} ${property}`)
  }

  logCount(missing.length, "property's photos", "properties' photos", "uploaded")
}

try {
  await uploadAll()
} catch (error) {
  console.error("Uploading photos failed:", error)
  process.exitCode = 1
}

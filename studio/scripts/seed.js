/**
 * Copies the saved content in tests/fixtures into Sanity, with its photos and resume.
 *
 *   npm run seed                  Fills an empty dataset. Stops if any of the documents already exist.
 *   npm run seed -- --overwrite   Replaces the documents that exist, losing changes made in the Studio.
 *   npm run seed -- --dry-run     Lists the documents without contacting Sanity.
 *
 * Needs SANITY_WRITE_TOKEN (an Editor token) in the environment. Document ids are fixed and assets are
 * stored by their contents, so running it again never creates duplicates.
 */

import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@sanity/client'
import { buildDocuments } from './documents.js'

const FIXTURES = path.join(import.meta.dirname, '../../tests/fixtures')
const args = process.argv.slice(2)

const stop = (message) => {
  console.error(message)
  process.exit(1)
}

const content = JSON.parse(fs.readFileSync(path.join(FIXTURES, 'content.json'), 'utf8'))

/** Every file the content uses, by its path on the site. */
const assetPaths = new Set()
buildDocuments(content, (src) => assetPaths.add(src) && src)

if (args.includes('--dry-run')) {
  buildDocuments(content, (src) => src).forEach((document) => console.log(`${document._type}  ${document._id}`))
  console.log(`Files: ${[...assetPaths].join(', ')}`)
  process.exit()
}

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const token = process.env.SANITY_WRITE_TOKEN
if (!projectId) stop('Set SANITY_STUDIO_PROJECT_ID in studio/.env first.')
if (!token) stop('Set SANITY_WRITE_TOKEN to an Editor token first.')

const client = createClient({ projectId, dataset, token, apiVersion: '2025-02-19', useCdn: false, perspective: 'raw' })

try {
  const ids = buildDocuments(content, (src) => src).map((document) => document._id)
  const existing = await client.fetch('*[_id in $ids]._id', { ids })
  if (existing.length && !args.includes('--overwrite')) {
    stop(`${existing.length} of these documents are already in "${dataset}". To replace them and lose any changes made in the Studio, run: npm run seed -- --overwrite`)
  }

  const uploaded = new Map()
  for (const src of assetPaths) {
    const file = path.join(FIXTURES, 'assets', src)
    const kind = src.endsWith('.pdf') ? 'file' : 'image'
    const asset = await client.assets.upload(kind, fs.createReadStream(file), { filename: path.basename(file) })
    uploaded.set(src, asset._id)
    console.log(`Uploaded ${src}`)
  }

  // One transaction: either everything is written or nothing is.
  const transaction = client.transaction()
  buildDocuments(content, (src) => uploaded.get(src)).forEach((document) => transaction.createOrReplace(document))
  await transaction.commit()
  console.log(`Wrote and published ${ids.length} documents to "${dataset}". You can delete the Editor token now.`)
} catch (error) {
  // Only the message: the full error includes the request, token and all.
  stop(`Seeding failed: ${error.message}`)
}

/**
 * Replaces the saved content in tests/fixtures with what is published in Sanity right now.
 * Run it with `npm run content:refresh`, then `npm run build:saved && npm run test:update` to update the snapshots.
 */

const fs = require('fs')
const os = require('os')
const path = require('path')

require('dotenv').config({ path: path.join(__dirname, '../.env'), quiet: true })

const { SAVED_ASSETS, SAVED_CONTENT, fetchFromSanity, writeAssets } = require('../src/data/content')

const refresh = async () => {
  if (!process.env.SANITY_PROJECT_ID || !process.env.SANITY_READ_TOKEN) {
    throw new Error('Set SANITY_PROJECT_ID and SANITY_READ_TOKEN in .env first. See .env.example.')
  }

  const { content, assets } = await fetchFromSanity()

  // Download everything before touching the saved copy, so a failure leaves it as it was.
  const downloads = fs.mkdtempSync(path.join(os.tmpdir(), 'site-assets-'))
  try {
    await writeAssets(assets, downloads)
    fs.rmSync(SAVED_ASSETS, { recursive: true, force: true })
    fs.cpSync(downloads, SAVED_ASSETS, { recursive: true })
    fs.writeFileSync(SAVED_CONTENT, `${JSON.stringify(content, null, 2)}\n`)
  } finally {
    fs.rmSync(downloads, { recursive: true, force: true })
  }
  console.log(`Saved ${assets.length} files and the content to tests/fixtures`)
}

refresh().catch((error) => {
  console.error(error.message)
  process.exit(1)
})

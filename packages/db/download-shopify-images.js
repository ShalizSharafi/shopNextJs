import fs from 'node:fs/promises'
import path from 'node:path'

const OUTPUT_DIR = path.join(
  process.env.HOME,
  'Downloads/rhode-shopify-images'
)

const response = await fetch(
  'https://www.rhodeskin.com/products.json?limit=250'
)

if (!response.ok) {
  throw new Error(`Shopify request failed: ${response.status}`)
}

const { products } = await response.json()

const pocketBlushProducts = products.filter((product) =>
  product.tags.includes('pdp:pocket-blush')
)

const downloadedImages = new Set()

for (const product of pocketBlushProducts) {
  const shade = product.handle.replace('pocket-blush-', '')
  const shadeDir = path.join(OUTPUT_DIR, shade)

  await fs.mkdir(shadeDir, { recursive: true })

  for (const image of product.images) {
    const imageUrl = image.src

    if (downloadedImages.has(imageUrl)) continue

    downloadedImages.add(imageUrl)

    const extension = path.extname(new URL(imageUrl).pathname) || '.jpg'
    const filename = `${String(image.position).padStart(2, '0')}${extension}`
    const filePath = path.join(shadeDir, filename)

    try {
      const imageResponse = await fetch(imageUrl)

      if (!imageResponse.ok) {
        throw new Error(`HTTP ${imageResponse.status}`)
      }

      const buffer = Buffer.from(await imageResponse.arrayBuffer())
      await fs.writeFile(filePath, buffer)

      console.log(`Downloaded: ${shade}/${filename}`)
    } catch (error) {
      console.error(`Failed: ${imageUrl}`, error.message)
    }
  }
}

console.log(`Finished. Processed ${downloadedImages.size} unique images.`)
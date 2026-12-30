import { eq, and, isNull } from 'drizzle-orm'
import {
  products,
  productImages,
} from './schema.js'
import { db } from './db.js'
import cloudinary from './cloudinary.js'

// Neon product slug → Shopify handle(s)
const productHandleMap = {
  'barrier-butter': ['barrier-butter'],
  'barrier-restore-cream': ['barrier-restore-cream'],
  'caffeine-reset': ['caffeine-reset'],
  'glazing-milk': ['glazing-milk'],
  'glazing-mist': ['glazing-mist'],
  'peptide-glazing-fluid': ['peptide-glazing-fluid'],
  'pineapple-refresh': ['pineapple-refresh-cleanser'],
  'pocket-pearl': ['pocket-pearl-gemini', 'pocket-pearl-monet', 'pocket-pearl-monaco'],
  'pocket-plush': ['pocket-plush-tucson', 'pocket-plush-baldwin'],
  'the-barrier-set': ['the-barrier-set'],
  'the-lip-boost-set': ['the-peptide-lip-boost-set'],
  'the-refresh-set': ['the-refresh-set'],
  'the-rhode-kit': ['full-rhode-kit'],
  'the-spotwear-trio': ['the-spotwear-trio'],
  'the-travel-set': ['the-travel-set'],
  'the-winter-skin-set': ['the-winter-skin-set'],
}

// Fetch Shopify products
const response = await fetch(
  'https://www.rhodeskin.com/products.json?limit=250'
)

if (!response.ok) {
  throw new Error(`Shopify request failed: ${response.status}`)
}

const data = await response.json()

const neonProducts = await db
  .select()
  .from(products)

let totalImages = 0
let totalProducts = 0

for (const [slug, handles] of Object.entries(productHandleMap)) {
  const neonProduct = neonProducts.find(
    (product) => product.slug === slug
  )

  if (!neonProduct) {
    console.log(`Skipped: ${slug} — not found in Neon`)
    continue
  }

  const shopifyProducts = data.products.filter(
    (product) => handles.includes(product.handle)
  )

  if (!shopifyProducts.length) {
    console.log(`Skipped: ${slug} — no Shopify product found`)
    continue
  }

  const images = []

  for (const shopifyProduct of shopifyProducts) {
    for (const image of shopifyProduct.images) {
      const publicId =
        `rhode-shop/products/${shopifyProduct.handle}/${image.id}`

      const cloudinaryImage = await cloudinary.api.resource(publicId)

      images.push({
        productId: neonProduct.id,
        variantId: null,
        url: cloudinaryImage.secure_url,
        alt: image.alt || null,
        position: images.length + 1,
      })
    }
  }

  if (!images.length) {
    console.log(`Skipped: ${slug} — no images`)
    continue
  }

  await db.transaction(async (tx) => {
    await tx
      .delete(productImages)
      .where(
        and(
          eq(productImages.productId, neonProduct.id),
          isNull(productImages.variantId)
        )
      )

    await tx.insert(productImages).values(images)
  })

  totalProducts++
  totalImages += images.length

  console.log(`Finished: ${slug} — ${images.length} images`)
}

console.log(
  `\nComplete: ${totalImages} images across ${totalProducts} products`
)
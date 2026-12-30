import { eq } from 'drizzle-orm'
import {
  products as productsTable,
  productVariants,
} from './schema.js'
import { db } from './db.js'

// Fetch Shopify products
const response = await fetch(
  'https://www.rhodeskin.com/products.json?limit=250'
)

if (!response.ok) {
  throw new Error(`Shopify request failed: ${response.status}`)
}

const data = await response.json()
const candyApple = data.products.find(
  (product) => product.handle === 'pocket-blush-candy-apple'
)

console.log(candyApple.images)

// Inspect Shopify images
for (const product of data.products) {
  if (product.tags.some((tag) => tag.startsWith('pdp:'))) {
    console.log(
      product.handle,
      '| images:',
      product.images.length,
      '| variant IDs:',
      product.images.filter((image) => image.variant_ids.length > 0).length
    )
  }
}

// Fetch Neon variants
const dbVariants = await db
  .select({
    productSlug: productsTable.slug,
    shadeName: productVariants.shadeName,
    scent: productVariants.scent,
    size: productVariants.size,
    sku: productVariants.sku,
  })
  .from(productVariants)
  .innerJoin(
    productsTable,
    eq(productVariants.productId, productsTable.id)
  )

console.log('\nNEON VARIANTS')

for (const variant of dbVariants) {
  console.log(
    variant.productSlug,
    '|',
    variant.shadeName || '-',
    '|',
    variant.scent || '-',
    '|',
    variant.size || '-',
    '|',
    variant.sku
  )
}
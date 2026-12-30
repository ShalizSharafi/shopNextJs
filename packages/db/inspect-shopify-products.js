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

for (const product of pocketBlushProducts) {
  console.log({
    title: product.title,
    handle: product.handle,
    images: product.images.map((image) => ({
      position: image.position,
      src: image.src,
    })),
  })
}

console.log(`Found ${pocketBlushProducts.length} Pocket Blush products.`)
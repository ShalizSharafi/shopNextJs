import cloudinary from './cloudinary.js'

const response = await fetch(
  'https://www.rhodeskin.com/products.json?limit=250'
)

if (!response.ok) {
  throw new Error(`Shopify request failed: ${response.status}`)
}

const data = await response.json()

for (const product of data.products) {
  for (const image of product.images) {
    try {
  const result = await cloudinary.uploader.upload(image.src, {
    folder: `rhode-shop/products/${product.handle}`,
    public_id: String(image.id),
    overwrite: true,
  })

  console.log(
    `Uploaded: ${product.handle} | ${image.position} | ${result.public_id}`
  )
} catch (error) {
  console.error(
    `FAILED: ${product.handle} | Image ${image.id} | ${error.message}`
  )
}
  }
}


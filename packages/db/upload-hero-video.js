import cloudinary from './cloudinary.js'

const result = await cloudinary.uploader.upload(
  'https://cdn.shopify.com/videos/c/o/v/42a976df871e4be382bfea5e6b9a3a31.mp4',
  {
    folder: 'rhode-shop/hero',
    public_id: 'homepage-hero',
    overwrite: true,
    resource_type: 'video',
  }
)

console.log('Hero video:', result.secure_url)
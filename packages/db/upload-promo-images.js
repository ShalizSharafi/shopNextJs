import cloudinary from './cloudinary.js'

const images = [
  {
    name: 'glazed-faves',
    url: 'https://www.rhodeskin.com/cdn/shop/files/bb-hero-desktop-final_642d7f95-8961-4bff-81cc-3b3a56904e9c_2480x.jpg?v=1750823004',
  },
  {
    name: 'tinted-tidings',
    url: 'https://www.rhodeskin.com/cdn/shop/files/duo-datecake-pbj-hero1-desktop_2000x.jpg?v=1775519491',
  },
  {
  name: 'category-hero',
  url: 'https://www.rhodeskin.com/cdn/shop/files/holiday-2026-collection-page-desktop_2480x.jpg?v=1795070452',
},
 
]

for (const image of images) {
  const result = await cloudinary.uploader.upload(image.url, {
    folder: 'rhode-shop/promos',
    public_id: image.name,
    overwrite: true,
    resource_type: 'image',
  })

  console.log(`${image.name}: ${result.secure_url}`)
}
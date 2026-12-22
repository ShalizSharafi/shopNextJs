import dotenv from 'dotenv'

dotenv.config({ path: '../../.env' })

import fs from 'fs'
import path from 'path'
import cloudinary from './cloudinary.js'


const folderPath = '/Users/shaliz/Downloads/rhodeimages/skincare – rhode'

const files = fs
  .readdirSync(folderPath)
  .filter((file) => !file.startsWith('.'))

for (const file of files) {
  const filePath = path.join(folderPath, file)

  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: 'rhode-shop/products',
      resource_type: 'auto',
    })

    console.log(`Uploaded: ${file}`)
    console.log(result.secure_url)
  } catch (error) {
    console.error(`Failed: ${file}`)
    console.error(error.message)
  }
}
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import cloudinary from './cloudinary.js'

const currentDir = path.dirname(fileURLToPath(import.meta.url))

dotenv.config({
  path: path.resolve(currentDir, '../../.env'),
})

const result = await cloudinary.api.resources_by_tag('pocket-blush', {
  resource_type: 'image',
  max_results: 100,
})

console.log(result.resources)
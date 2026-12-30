import cloudinary from './cloudinary.js'

for (const resourceType of ['image', 'video', 'raw']) {
  let nextCursor
  let total = 0

  do {
    const result = await cloudinary.api.resources({
      resource_type: resourceType,
      type: 'upload',
      max_results: 500,
      next_cursor: nextCursor,
    })

    total += result.resources.length
    nextCursor = result.next_cursor
  } while (nextCursor)

  console.log(`${resourceType}: ${total} assets`)
}
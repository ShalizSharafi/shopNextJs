import { count, eq } from 'drizzle-orm'
import { db } from './db.js'
import { products, productImages } from './schema.js'

const rows = await db
  .select({
    product: products.slug,
    images: count(productImages.id),
  })
  .from(products)
  .leftJoin(productImages, eq(products.id, productImages.productId))
  .groupBy(products.id, products.slug)
  .orderBy(products.slug)

const missing = rows.filter((row) => Number(row.images) === 0)

console.table(rows)
console.log(`Products without images: ${missing.length}`)

process.exit()
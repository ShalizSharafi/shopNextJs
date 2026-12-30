
import { db } from '@rhode-shop/db/db'
import {
  collections,
  collectionProducts,
  products,
  productImages,
} from '@rhode-shop/db/schema'

import { eq, sql } from 'drizzle-orm'

const getProductImage = (imageIndex) => sql`(
  SELECT ${productImages.url}
  FROM ${productImages}
  WHERE ${productImages.productId} = ${products.id}
  ORDER BY ${productImages.position}
  LIMIT 1 OFFSET ${imageIndex}
)`

/**
 * @swagger
 * /api/collections:
 *   get:
 *     summary: Get all collections
 *     description: Retrieve all collections with their associated products.
 *     tags:
 *       - Collections
 *     responses:
 *       200:
 *         description: Collections retrieved successfully.
 */

export async function GET(){
       const collectionRows = await db.select().from(collections)

       const collectionProductRows = await db.select({
              collectionId: collectionProducts.collectionId,
              position: collectionProducts.position,
              id: products.id,
              slug: products.slug,
              name: products.name,
              tagline: products.tagline,
              type: products.type,
             image: getProductImage(0),
secondaryImage: getProductImage(1),
       }).from(collectionProducts).innerJoin(
              products,
              eq(collectionProducts.productId,products.id)
       ).orderBy(collectionProducts.position)

       /////For each collection, we're finding its matching products and placing them inside its products array.

       const collectionsWithProducts = collectionRows.map((c)=>({
              ...c,
              products : collectionProductRows.filter((cp)=>cp.collectionId === c.id)
       }))

       return Response.json(collectionsWithProducts)
}
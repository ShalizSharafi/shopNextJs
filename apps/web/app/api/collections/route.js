
import { db } from '@rhode-shop/db/db'
import {
  collections,
  collectionProducts,
  products,
} from '@rhode-shop/db/schema'
import { eq } from 'drizzle-orm'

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
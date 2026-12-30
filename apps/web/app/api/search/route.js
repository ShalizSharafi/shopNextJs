import { db } from '@rhode-shop/db/db'
import { products, productImages } from '@rhode-shop/db/schema'
import { ilike, sql } from 'drizzle-orm'
import { searchQuerySchema } from '@rhode-shop/schemas/product'

const getProductImage = (imageIndex) => sql`(
  SELECT ${productImages.url}
  FROM ${productImages}
  WHERE ${productImages.productId} = ${products.id}
  ORDER BY ${productImages.position}
  LIMIT 1 OFFSET ${imageIndex}
)`

// //- LIKE → case-sensitive matching.
// - ILIKE → case-insensitive matching.


/**
 * @swagger
 * /api/search:
 *   get:
 *     summary: Search products
 *     description: Search products by name and return up to 5 matching results.
 *     tags:
 *       - Search
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 1
 *           maxLength: 100
 *         description: Search term used to find products by name.
 *     responses:
 *       200:
 *         description: Search results retrieved successfully.
 *       400:
 *         description: Invalid or missing search query.
 */

export async function GET(request){
       const {searchParams} = new URL(request.url)
     //   const search = searchParams.get('q')

     const validation = searchQuerySchema.safeParse({
          q : searchParams.get('q')
     })

     if(!validation.success){
          return Response.json(
               {
      message: 'Invalid search query',
      errors: validation.error.issues,
    },
    { status: 400 }
          )
     }
     const {q} = validation.data

       const searchResults = await db.select({
              id: products.id,
              name: products.name,
              slug: products.slug,
              tagline: products.tagline,
                image: getProductImage(0),
      secondaryImage: getProductImage(1),
         }).from(products).where(
              ilike(products.name,`%${q}%`)//matches the search term anywhere in the name.
         ).limit(5) // returns at most 5 suggestions

         return Response.json(searchResults)
}

//safeParse() checks the query without throwing an exception.
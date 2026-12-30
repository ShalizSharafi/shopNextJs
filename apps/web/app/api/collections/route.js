
import { db } from '@rhode-shop/db/db'
import {
  collections,
  collectionProducts,
  products,
  productImages,
} from '@rhode-shop/db/schema'

import { eq, sql ,countDistinct , asc} from 'drizzle-orm'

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

// export async function GET(request){
//        const {searchParams} = new URL(request.url)
//        const slug = searchParams.get('slug')
//        const collectionRows = await db.select().from(collections)
//        const page = Math.max(1, Number(searchParams.get('page')) || 1)
//        const limit = Math.min(50, Math.max(1, Number(searchParams.get('limit')) || 9))

//          if (!slug) {
//     return Response.json(
//       { message: 'Collection slug is required.' },
//       { status: 400 }
//     )
//   }

//   const offset = (page - 1) * limit

//    // Find the requested collection
//   const [collection] = await db
//     .select()
//     .from(collections)
//     .where(eq(collections.slug, slug))

//   if (!collection) {
//     return Response.json(
//       { message: 'Collection not found.' },
//       { status: 404 }
//     )
//   }



//        const collectionProductRows = await db.select({
//               collectionId: collectionProducts.collectionId,
//               position: collectionProducts.position,
//               id: products.id,
//               slug: products.slug,
//               name: products.name,
//               tagline: products.tagline,
//               type: products.type,
//              image: getProductImage(0),
// secondaryImage: getProductImage(1),
//        }).from(collectionProducts).innerJoin(
//               products,
//               eq(collectionProducts.productId,products.id)
//        ).orderBy(collectionProducts.position)

//        /////For each collection, we're finding its matching products and placing them inside its products array.

//        const collectionsWithProducts = collectionRows.map((c)=>({
//               ...c,
//               products : collectionProductRows.filter((cp)=>cp.collectionId === c.id)
//        }))

//          // Count all products in this collection
//   const [countResult] = await db
//     .select({
//       total: countDistinct(products.id),
//     })
//     .from(collectionProducts)
//     .innerJoin(
//       products,
//       eq(collectionProducts.productId, products.id)
//     )
//     .where(eq(collectionProducts.collectionId, collection.id))

//   const totalProducts = countResult.total
//   const totalPages = Math.ceil(totalProducts / limit)



//       return Response.json({
//     collection,
//     products: productsRows,
//     totalProducts,
//     totalPages,
//     currentPage: page,
//   })
// }

export async function GET(request) {
  const { searchParams } = new URL(request.url)

  const slug = searchParams.get('slug')
  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const limit = Math.min(50, Math.max(1, Number(searchParams.get('limit')) || 9))

  if (!slug) {
    return Response.json(
      { message: 'Collection slug is required.' },
      { status: 400 }
    )
  }

  const offset = (page - 1) * limit

  // Find the requested collection
  const [collection] = await db
    .select()
    .from(collections)
    .where(eq(collections.slug, slug))

  if (!collection) {
    return Response.json(
      { message: 'Collection not found.' },
      { status: 404 }
    )
  }

  // Fetch products for the current page
  const productsRows = await db
    .select({
      collectionId: collectionProducts.collectionId,
      position: collectionProducts.position,
      id: products.id,
      slug: products.slug,
      name: products.name,
      tagline: products.tagline,
      type: products.type,
      image: getProductImage(0),
      secondaryImage: getProductImage(1),
    })
    .from(collectionProducts)
    .innerJoin(
      products,
      eq(collectionProducts.productId, products.id)
    )
    .where(eq(collectionProducts.collectionId, collection.id))
    .orderBy(asc(collectionProducts.position))
    .limit(limit)
    .offset(offset)

  // Count all products in this collection
  const [countResult] = await db
    .select({
      total: countDistinct(products.id),
    })
    .from(collectionProducts)
    .innerJoin(
      products,
      eq(collectionProducts.productId, products.id)
    )
    .where(eq(collectionProducts.collectionId, collection.id))

  const totalProducts = countResult.total
  const totalPages = Math.ceil(totalProducts / limit)

  return Response.json({
    collection,
    products: productsRows,
    totalProducts,
    totalPages,
    currentPage: page,
  })
}

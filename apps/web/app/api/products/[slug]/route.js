import { db } from '@rhode-shop/db/db'
import {
  products,
  productVariants,
  variantPrices,
  productImages,
    productDetails,
} from '@rhode-shop/db/schema'
import { eq, inArray } from 'drizzle-orm'

/**
 * @swagger
 * /api/products/{slug}:
 *   get:
 *     summary: Get a single product
 *     description: Retrieve a product by its slug, including its variants, prices, and images.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique slug of the product (e.g. glazing-milk).
 *     responses:
 *       200:
 *         description: Product retrieved successfully.
 *       404:
 *         description: Product not found.
 */

export async function GET(_,{params}){
       const {slug} = await params
        const product = await db.select().from(products).where(
              eq(products.slug,slug)
        )

        if(product.length === 0){
              return Response.json(
                     {message: 'Product not found'},
                     {status : 404}
              )
        }

        //selected product
        const productData = product[0] //drizzle select returns an array

        const variants = await db.select().from(productVariants).where(
              eq(productVariants.productId, productData.id)
        )//etrieving every variant belonging to the selected product.

        ///fetching the prices for the variants

        const prices = await db.select().from(variantPrices).where(
               inArray(variantPrices.variantId, variants.map((v)=>v.id))
        ) //used drizzle's inArray since variants is an array and we can't say eq(varaints.id), we need to map to get each varaint ids

        ///product images

        const images = await db.select().from(productImages).where(
             eq(productImages.productId, productData.id)
        )

        const variantsWithPrices = variants.map((v)=>({
              ...v, //keeping all the variant existing fields
              prices:prices.filter((p)=> p.variantId === v.id)
        }))

        const details = await db.select().from(productDetails).where(
            eq(productDetails.productId, productData.id)
        ).orderBy(productDetails.position)

        return Response.json({
              ...productData, //it's array we need to flat it,...productData spreads the product's fields into the response object
              variants: variantsWithPrices,
              images,
              details
        }) // this is the json data 
}




//////the response will have this structure {
//   "id": 2,
//   "slug": "glazing-milk",
//   "name": "Glazing Milk",
//   "variants": [],
//   "prices": [],
//   "images": []
// }

// then with variantsWithPrices we'll combine the variants and the price so it will looks like this, we keep all the variant and create that price field inside it too, which is the price of that varient with the same variantid

// {
//   "id": 2,
//   "slug": "glazing-milk",
//   "name": "Glazing Milk",
//   "tagline": "Ceramide facial essence",
//   "description": null,
//   "type": "single",
//   "badge": null,
//   "isExclusive": false,
//   "isActive": true,
//   "variants": [
//     {
//       "id": 2,
//       "productId": 2,
//       "sku": "RH-GLAZING-MILK-BIG",
//       "shadeName": null,
//       "scent": null,
//       "size": "Big",
//       "isActive": true,
//       "prices": [
//         {
//           "variantId": 2,
//           "currency": "EUR",
//           "amount": 4200
//         }
//       ]
//     },
//     {
//       "id": 3,
//       "productId": 2,
//       "sku": "RH-GLAZING-MILK-LITTLE",
//       "shadeName": null,
//       "scent": null,
//       "size": "Little",
//       "isActive": true,
//       "prices": [
//         {
//           "variantId": 3,
//           "currency": "EUR",
//           "amount": 2600
//         }
//       ]
//     }
//   ],
//   "images": []
// }
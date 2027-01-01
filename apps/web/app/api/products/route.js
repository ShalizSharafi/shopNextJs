import { db } from '@rhode-shop/db/db'
import { products,  categories,
  productCategories,  productVariants,
  variantPrices,  productImages,
} from '@rhode-shop/db/schema'
  import { asc, desc, eq, min, sql, countDistinct} from 'drizzle-orm'
import { productQuerySchema } from '@rhode-shop/schemas/product'

const getProductImage = (imageIndex) => sql`(
  SELECT ${productImages.url}
  FROM ${productImages}
  WHERE ${productImages.productId} = ${products.id}
  ORDER BY ${productImages.position}
  LIMIT 1 OFFSET ${imageIndex}
)`

const getDefaultVariant = (column) => sql`(
  SELECT ${column}
  FROM ${productVariants}
  WHERE ${productVariants.productId} = ${products.id}
    AND ${productVariants.isActive} = true
  ORDER BY ${productVariants.id} ASC
  LIMIT 1
)`

const getDefaultVariantPrice = sql`(
  SELECT ${variantPrices.amount}
  FROM ${productVariants}
  INNER JOIN ${variantPrices}
    ON ${productVariants.id} = ${variantPrices.variantId}
  WHERE ${productVariants.productId} = ${products.id}
    AND ${productVariants.isActive} = true
    AND ${variantPrices.currency} = 'EUR'
  ORDER BY ${productVariants.id} ASC
  LIMIT 1
)`

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     description: Retrieve products with optional category filtering and sorting.
 *     tags:
 *       - Products
 *     parameters:
 *       - in: query
 *         name: category
 *         required: false
 *         schema:
 *           type: string
 *         description: Filter products by category slug (e.g. skin).
 *       - in: query
 *         name: sort
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - name-asc
 *             - name-desc
 *             - price-asc
 *             - price-desc
 *         description: Sort products by name or minimum variant price.
 *     responses:
 *       200:
 *         description: Products retrieved successfully.
 *       400:
 *         description: Invalid query parameters.
 */
  
export async function GET(request){
      const {searchParams} = new URL(request.url)
       // const category = searchParams.get('category')
       // const sort = searchParams.get('sort')
       const validation = productQuerySchema.safeParse({
              category : searchParams.get('category') || undefined ,
              sort: searchParams.get('sort') || undefined ,
               page: searchParams.get('page') || undefined,
              limit: searchParams.get('limit') || undefined,
       })

       if(!validation.success){
              return Response.json(
                     { message: 'Invalid query parameters', errors: validation.error.issues },
                      { status: 400 }
              )
       }

       const {category, sort, page, limit} = validation.data
       const offset = (page - 1) * limit


      let orderBy
      let query
      let countQuery

      if(sort === 'name-asc'){
       orderBy = asc(products.name)
      }else if(sort === 'name-desc'){
       orderBy = desc(products.name)
      } 
      
      if(sort === 'price-asc'){
       orderBy = asc(min(variantPrices.amount))
      }else if(sort === 'price-desc'){
       orderBy = desc(min(variantPrices.amount))
      }//This doesn't query the database yet. It simply builds the sorting instruction that we'll give to Drizzle


      
      if(category){
       ///filter categories by slug

       query =  db.select({
              id: products.id,
              slug: products.slug,
              name: products.name,
              tagline: products.tagline,
              description: products.description,
              type: products.type,
              badge: products.badge,
              isExclusive: products.isExclusive,
              isActive: products.isActive,  
image: getProductImage(0),
secondaryImage: getProductImage(1),
price: min(variantPrices.amount),
variantId: getDefaultVariant(productVariants.id),
variantPrice: getDefaultVariantPrice,
       }).from(products).innerJoin(
              productCategories,
              eq(products.id,productCategories.productId)
       ).innerJoin(
              categories,
              eq(productCategories.categoryId, categories.id)
       ).innerJoin(
              productVariants,
              eq(products.id, productVariants.productId)
       ).innerJoin(
              variantPrices,
              eq(productVariants.id, variantPrices.variantId)
       )
       .where(eq(categories.slug, category)).groupBy(
              products.id,
              products.slug,
              products.name,
              products.description,
              products.tagline,
              products.isExclusive,
              products.isActive,
              products.badge,
              products.type
       )
/////////group by: SQL needs to know which product each minimum price belongs to.
countQuery = db
    .select({ total: countDistinct(products.id) })
    .from(products)
    .innerJoin(
      productCategories,
      eq(products.id, productCategories.productId)
    )
    .innerJoin(
      categories,
      eq(productCategories.categoryId, categories.id)
    )
    .innerJoin(
      productVariants,
      eq(products.id, productVariants.productId)
    )
    .innerJoin(
      variantPrices,
      eq(productVariants.id, variantPrices.variantId)
    )
    .where(eq(categories.slug, category))

      }else{

       ///all products and unfiltered

       query =  db.select({
              id: products.id,
              slug: products.slug,
              name: products.name,
              tagline: products.tagline,
              description: products.description,
              type: products.type,
              badge: products.badge,
              isExclusive: products.isExclusive,
              isActive: products.isActive,
              price: min(variantPrices.amount),
              image: getProductImage(0),
secondaryImage: getProductImage(1),
variantId: getDefaultVariant(productVariants.id),
variantPrice: getDefaultVariantPrice,
       }).from(products).innerJoin(
              productVariants,
              eq(products.id, productVariants.productId)
       ).innerJoin(
              variantPrices,
              eq(productVariants.id, variantPrices.variantId)
            ).groupBy(
            products.id,
            products.slug,
            products.name,
            products.tagline,
            products.description,
            products.type,
            products.badge,
            products.isExclusive,
            products.isActive
         )

           countQuery = db
    .select({ total: countDistinct(products.id) })
    .from(products)
    .innerJoin(
      productVariants,
      eq(products.id, productVariants.productId)
    )
    .innerJoin(
      variantPrices,
      eq(productVariants.id, variantPrices.variantId)
    )
      }






      if(orderBy) query = query.orderBy(orderBy) // so if there was no orderby we wouldn't face a problem. this basically means if there was any order by then assign it to the query
      
      const productsRows = await query.limit(limit).offset(offset)
      const [countResult] = await countQuery
      const totalProducts = countResult.total
      const totalPages = Math.ceil(totalProducts / limit)

      return Response.json({
        products: productsRows,
       totalProducts,
        totalPages,
        currentPage: page,
      })
}


// endpoint api/products is connecting to neon
//request gives us access to the incoming HTTP request, including its URL and query parameters.

////////////filter by  category slug:

///We can use a SQL JOIN to connect the three tables:
// - products
// - product_categories
// - categories
// Conceptually, the database does this:
// 1. Find the category whose slug is skin.
// 2. Find the product IDs associated with that category.
// 3. Return those products.



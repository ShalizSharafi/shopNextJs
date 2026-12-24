import { db } from '@rhode-shop/db/db'
import { products,  categories,
  productCategories, } from '@rhode-shop/db/schema'
  import { eq } from 'drizzle-orm'


  
export async function GET(request){
      const {searchParams} = new URL(request.url)
      const category = searchParams.get('category')

      let productsRows

      if(category){
       ///filter categories by slug

       productsRows = await db.select({
              id: products.id,
              slug: products.slug,
              name: products.name,
              tagline: products.tagline,
              description: products.description,
              type: products.type,
              badge: products.badge,
              isExclusive: products.isExclusive,
              isActive: products.isActive,  
       }).from(products).innerJoin(
              productCategories,
              eq(products.id,productCategories.productId)
       ).innerJoin(
              categories,
              eq(productCategories.categoryId, categories.id)
       ).where(eq(categories.slug, category))

      }else{
       ///all products

       productsRows = await db.select().from(products)
      }

      return Response.json(productsRows)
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
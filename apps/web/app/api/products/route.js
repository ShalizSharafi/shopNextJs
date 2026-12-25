import { db } from '@rhode-shop/db/db'
import { products,  categories,
  productCategories, } from '@rhode-shop/db/schema'
  import { eq } from 'drizzle-orm'
  import { asc, desc } from 'drizzle-orm'


  
export async function GET(request){
      const {searchParams} = new URL(request.url)
      const category = searchParams.get('category')
      const sort = searchParams.get('sort')
      let orderBy
      let query

      if(sort === 'name-asc'){
       orderBy = asc(products.name)
      }else if(sort === 'name-desc'){
       orderBy = desc(products.name)
      } //This doesn't query the database yet. It simply builds the sorting instruction that we'll give to Drizzle

      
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
       }).from(products).innerJoin(
              productCategories,
              eq(products.id,productCategories.productId)
       ).innerJoin(
              categories,
              eq(productCategories.categoryId, categories.id)
       ).where(eq(categories.slug, category))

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
       }).from(products)
      }

      if(orderBy) query = await query.orderBy(orderBy) // so if there was no orderby we wouldn't face a problem. this basically means if there was any order by then assign it to the query
      
      const productsRows = await query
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
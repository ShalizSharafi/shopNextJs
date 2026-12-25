import { db } from '@rhode-shop/db/db'
import { products } from '@rhode-shop/db/schema'
import { ilike } from 'drizzle-orm'

// //- LIKE → case-sensitive matching.
// - ILIKE → case-insensitive matching.

export async function GET(request){
       const {searchParams} = new URL(request.url)
       const search = searchParams.get('q')

       const searchResults = await db.select({
              id: products.id,
              name: products.name,
              slug: products.slug,
              tagline: products.tagline,
         }).from(products).where(
              ilike(products.name,`%${search}%`)//matches the search term anywhere in the name.
         ).limit(5) // returns at most 5 suggestions

         return Response.json(searchResults)
}
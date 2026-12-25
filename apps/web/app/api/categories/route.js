import { db } from '@rhode-shop/db/db'
import { categories } from '@rhode-shop/db/schema'

export async function GET(){
       const categoriesRows = await db.select().from(categories)

       return Response.json(categoriesRows)
}
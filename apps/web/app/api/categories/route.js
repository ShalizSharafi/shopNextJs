import { db } from '@rhode-shop/db/db'
import { categories } from '@rhode-shop/db/schema'

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Get all categories
 *     description: Retrieve all product categories.
 *     tags:
 *       - Categories
 *     responses:
 *       200:
 *         description: Categories retrieved successfully.
 */

export async function GET(){
       const categoriesRows = await db.select().from(categories)

       return Response.json(categoriesRows)
}
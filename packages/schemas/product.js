
//product query validation.

import {z} from "zod";

//Swagger's enum informs the API user of valid values; Zod actually validates incoming requests.
export const productQuerySchema = z.object({
       category : z.string().optional(),
       //optional string because the customer doesn't have to filter by category.
       sort: z
       .enum([
       'name-asc',
      'name-desc',
      'price-asc',
      'price-desc',
       ]).optional(),
       //sort: optional, but if provided, it must match one of our four supported sorting options.

         page: z.coerce.number().int().positive().default(1),

  limit: z.coerce.number().int().positive().max(50).default(9),

})

export const searchQuerySchema = z.object({
       q : z.string().trim().min(1).max(100)
})


/////What Zod does
// We define the rules once:
// - category must be a valid string.
// - sort must be one of our supported sorting options.
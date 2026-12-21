import dotenv from 'dotenv'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { categories, products ,productCategories, productVariants} from './schema.js'


dotenv.config({ path: '../../.env' })

const client = postgres(process.env.DATABASE_URL)
const db = drizzle(client)

//////skin category with avoiding the duplicates
const [skinCategory] = await db.insert(categories).values({
       slug:'skin',
       name:'skin'
}).onConflictDoUpdate({
       target : categories.slug,
       set :{
              name: 'skin'
       }
}).returning()

/////// skin products 

const skinProducts = [
  {
    slug: 'the-winter-skin-set',
    name: 'The Winter Skin Set',
    tagline: 'Holiday edition gift',
    type: 'set',
    badge: 'Only at rhode',
    isExclusive: true,
    isActive: true,
  },
  {
    slug: 'glazing-milk',
    name: 'Glazing Milk',
    tagline: 'Ceramide facial essence',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'glazing-mist',
    name: 'Glazing Mist',
    tagline: 'Hydrating face spray',
    type: 'single',
    badge: 'New',
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'barrier-butter',
    name: 'Barrier Butter',
    tagline: 'Intensive moisture balm',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'peptide-lip-treatment',
    name: 'Peptide Lip Treatment',
    tagline: 'The nourishing lip layer',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'caffeine-reset',
    name: 'Caffeine Reset',
    tagline: 'Sculpting cream mask',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'peptide-eye-prep',
    name: 'Peptide Eye Prep',
    tagline: 'Depuffing eye patches',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'peptide-glazing-fluid',
    name: 'Peptide Glazing Fluid',
    tagline: 'Dewy gel serum',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'spotwear',
    name: 'Spotwear',
    tagline: 'Hydrocolloid Pimple Shield',
    type: 'single',
    badge: 'New',
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'peptide-lip-boost',
    name: 'Peptide Lip Boost',
    tagline: 'Plumping lip mask',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'the-refresh-set',
    name: 'The Refresh Set',
    tagline: 'Three hydrating essentials',
    type: 'set',
    badge: 'Only at rhode',
    isExclusive: true,
    isActive: true,
  },
  {
    slug: 'the-rhode-kit',
    name: 'The Rhode Kit',
    tagline: 'Four daily skin essentials',
    type: 'set',
    badge: 'Only at rhode',
    isExclusive: true,
    isActive: true,
  },
  {
    slug: 'highlight-milk',
    name: 'Highlight Milk',
    tagline: 'Multipurpose luminizer',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'barrier-restore-cream',
    name: 'Barrier Restore Cream',
    tagline: 'Comforting daily moisturizer',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'the-spotwear-trio',
    name: 'The Spotwear Trio',
    tagline: 'Three Shapes Of Your Choice',
    type: 'set',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'pineapple-refresh',
    name: 'Pineapple Refresh',
    tagline: 'PGA daily cleanser',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'the-barrier-set',
    name: 'The Barrier Set',
    tagline: 'Skin nourishing trio',
    type: 'set',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'the-lip-boost-set',
    name: 'The Lip Boost Set',
    tagline: 'Plumping lip masks',
    type: 'set',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'the-travel-set',
    name: 'The Travel Set',
    tagline: 'Six travel-friendly essentials',
    type: 'set',
    badge: 'Only at rhode',
    isExclusive: true,
    isActive: true,
  },
]


/////inserting to products

await db
  .insert(products)
  .values(skinProducts)
  .onConflictDoNothing({
    target: products.slug,
  })

  /////productcategories table 

const skinProductRows = await db
  .select()
  .from(products)

await db.insert(productCategories).values(
       skinProductRows.map((p)=>({
              productId : p.id,
              categoryId : skinCategory.id
       }))
)

console.log(
  await db
    .select()
    .from(productCategories)
)



await client.end()
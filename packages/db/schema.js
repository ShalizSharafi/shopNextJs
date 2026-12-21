
import {pgTable,serial,varchar,text,boolean,pgEnum,integer,
} from 'drizzle-orm/pg-core'

export const productTypeEnum = pgEnum('product_type', ['single', 'set'])
//Think of pgEnum as a database rule for a column.

export const categories = pgTable('categories',{
  id: serial('id').primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
})

export const products = pgTable('products',{
  id: serial('id').primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  tagline: varchar('tagline', { length: 255 }),
  description: text('description'),
  type: productTypeEnum('type').notNull(),
  badge: varchar('badge', { length: 50 }),
  isExclusive: boolean('is_exclusive').notNull().default(false),
  isActive: boolean('is_active').notNull().default(true),
})

export const productCategories = pgTable('product_categories', {
  productId: integer('product_id')
    .notNull()
    .references(() => products.id),
  categoryId: integer('category_id')
    .notNull()
    .references(() => categories.id),
})

export const productVariants = pgTable('product_variants', {
  id: serial('id').primaryKey(),
  productId: integer('product_id')
    .notNull()
    .references(() => products.id),
  sku: varchar('sku', { length: 100 }).notNull().unique(),
  shadeName: varchar('shade_name', { length: 100 }),
  scent: varchar('scent', { length: 100 }),
  size: varchar('size', { length: 100 }),
  isActive: boolean('is_active').notNull().default(true),
})

export const variantPrices = pgTable('variant_prices', {
  variantId: integer('variant_id')
    .notNull()
    .references(() => productVariants.id),
  currency: varchar('currency', { length: 3 }).notNull(),
  amount: integer('amount').notNull(),
})

export const inventory = pgTable('inventory', {
  variantId: integer('variant_id')
    .notNull()
    .references(() => productVariants.id),
  quantity: integer('quantity').notNull().default(0),
})

export const productImages = pgTable('product_images', {
  id: serial('id').primaryKey(),
  productId: integer('product_id')
    .notNull()
    .references(() => products.id),
  variantId: integer('variant_id').references(() => productVariants.id),
  url: text('url').notNull(),
  alt: varchar('alt', { length: 255 }),
  position: integer('position').notNull().default(0),
})

export const collections = pgTable('collections', {
  id: serial('id').primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
})

export const collectionProducts = pgTable('collection_products', {
  collectionId: integer('collection_id')
    .notNull()
    .references(() => collections.id),
  productId: integer('product_id')
    .notNull()
    .references(() => products.id),
  position: integer('position').notNull().default(0),
})

export const bundleItems = pgTable('bundle_items', {
  bundleProductId: integer('bundle_product_id')
    .notNull()
    .references(() => products.id),
  childProductId: integer('child_product_id')
    .notNull()
    .references(() => products.id),
  quantity: integer('quantity').notNull().default(1),
})

// Bundle: "Lip Set"
//    ↓
// bundle_items
//    ├── Lip Treatment × 1
//    ├── Peptide Lip Tint × 1
//    └── Peptide Lip Tint × 1


// Collection: "Summer Essentials"
//         ↓
// collection_products
//         ↓
// Product A
// Product B
// Product C

import {pgTable,serial,varchar,text,boolean,pgEnum,integer,timestamp,unique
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

export const productCategories = pgTable(
  'product_categories',
  {
    productId: integer('product_id')
      .notNull()
      .references(() => products.id),
    categoryId: integer('category_id')
      .notNull()
      .references(() => categories.id),
  },
  (table) => [
    unique().on(table.productId, table.categoryId),
  ] //The combination of productId and categoryId must be unique. table means productCategories table, that's why we can say table.productId,
  //unique combination of product + category.
)

export const productVariants = pgTable('product_variants', {
  id: serial('id').primaryKey(),
  productId: integer('product_id')
    .notNull()
    .references(() => products.id),
  sku: varchar('sku', { length: 100 }).notNull().unique(),
  shadeName: varchar('shade_name', { length: 100 }),
  shadeColor: varchar('shade_color', { length: 50 }),
scent: varchar('scent', { length: 100 }),
  scent: varchar('scent', { length: 100 }),
  size: varchar('size', { length: 100 }),
  isActive: boolean('is_active').notNull().default(true),
})

export const variantPrices = pgTable(
  'variant_prices',
  {
    variantId: integer('variant_id')
      .notNull()
      .references(() => productVariants.id),
    currency: varchar('currency', { length: 3 }).notNull(),
    amount: integer('amount').notNull(),
  },
  (table) => [
    unique().on(table.variantId, table.currency),
  ]
)

export const inventory = pgTable(
  'inventory',
  {
    variantId: integer('variant_id')
      .notNull()
      .references(() => productVariants.id),
    quantity: integer('quantity').notNull().default(0),
  },
  (table) => [
    unique().on(table.variantId),
  ]
) //Each variant can have only one inventory row.
// variant 5 → quantity 20
// variant 5 → quantity 30  ❌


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

export const productDetails = pgTable('product_details', {
  id: serial('id').primaryKey(),
  productId: integer('product_id')
    .notNull()
    .references(() => products.id),
  title: varchar('title', { length: 100 }).notNull(),
  content: text('content').notNull(),
  position: integer('position').notNull().default(0),
})

export const collections = pgTable('collections', {
  id: serial('id').primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
})

export const collectionProducts = pgTable(
  'collection_products',
  {
    collectionId: integer('collection_id')
      .notNull()
      .references(() => collections.id),
    productId: integer('product_id')
      .notNull()
      .references(() => products.id),
    position: integer('position').notNull().default(0),
  },
  (table) => [
    unique().on(table.collectionId, table.productId),
  ]
) //tells us which products belong to which collections.

export const bundleItems = pgTable(
  'bundle_items',
  {
    bundleProductId: integer('bundle_product_id')
      .notNull()
      .references(() => products.id),
    childProductId: integer('child_product_id')
      .notNull()
      .references(() => products.id),
    quantity: integer('quantity').notNull().default(1),
  },
  (table) => [
    unique().on(table.bundleProductId, table.childProductId),
  ]
)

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




// users databse 

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  firstName: varchar('first_name', { length: 100 }),
  lastName: varchar('last_name', { length: 100 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export const addresses = pgTable('addresses', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id),
  line1: varchar('line1', { length: 255 }).notNull(),
  city: varchar('city', { length: 100 }).notNull(),
  postalCode: varchar('postal_code', { length: 20 }).notNull(),
  countryCode: varchar('country_code', { length: 2 }).notNull(),
})


// users
//   │
//   └── addresses
//         user_id → users.id




////////carts and cartitems
//Notice userId in carts is nullable because the design allows guest carts: 

export const carts = pgTable('carts', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  currency: varchar('currency', { length: 3 }).notNull(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
})

export const cartItems = pgTable('cart_items', {
  id: serial('id').primaryKey(),
  cartId: integer('cart_id')
    .notNull()
    .references(() => carts.id),
  variantId: integer('variant_id')
    .notNull()
    .references(() => productVariants.id),
  quantity: integer('quantity').notNull().default(1),
})


//////orders and order_ites

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  orderNumber: varchar('order_number', { length: 50 }).notNull().unique(),
  userId: integer('user_id').references(() => users.id),
  email: varchar('email', { length: 255 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(),
  currency: varchar('currency', { length: 3 }).notNull(),
  subtotal: integer('subtotal').notNull(),
  shippingTotal: integer('shipping_total').notNull(),
  total: integer('total').notNull(),
  shippingAddress: text('shipping_address').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id')
    .notNull()
    .references(() => orders.id),
  variantId: integer('variant_id')
    .notNull()
    .references(() => productVariants.id),
  productName: varchar('product_name', { length: 255 }).notNull(),
  variantName: varchar('variant_name', { length: 255 }),
  unitPrice: integer('unit_price').notNull(),
  quantity: integer('quantity').notNull(),
})



///marketing
//subscribers ans campaings

export const subscribers = pgTable('subscribers', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 30 }),
  emailConsent: boolean('email_consent').notNull().default(false),
  smsConsent: boolean('sms_consent').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  unsubscribedAt: timestamp('unsubscribed_at'),
})

export const campaigns = pgTable('campaigns', {
  id: serial('id').primaryKey(),
  type: varchar('type', { length: 20 }).notNull(),
  channel: varchar('channel', { length: 20 }).notNull(),
  subject: varchar('subject', { length: 255 }).notNull(),
  body: text('body').notNull(),
  status: varchar('status', { length: 50 }).notNull(),
  sentAt: timestamp('sent_at'),
})

////stock_alerts

export const stockAlerts = pgTable('stock_alerts', {
  id: serial('id').primaryKey(),
  variantId: integer('variant_id')
    .notNull()
    .references(() => productVariants.id),
  email: varchar('email', { length: 255 }).notNull(),
  notifiedAt: timestamp('notified_at'),
})

// stock_alerts
//     ↓
// variant_id
//     ↓
// product_variants
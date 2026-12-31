import dotenv from 'dotenv'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { categories, products ,productCategories, productVariants, variantPrices,inventory , bundleItems, collections,collectionProducts, productDetails} from './schema.js'
import { inArray, eq } from 'drizzle-orm'


dotenv.config({ path: '../../.env' })

const client = postgres(process.env.DATABASE_URL)
const db = drizzle(client)

/////////CATALOG
/////the category itself, ok?? not hte products!! forcus shaliz focus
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

////lip + cheek catalog

const [lipCheekCategory] = await db.insert(categories).values({
       slug:'lip-cheek',
       name:'Lip + Cheek'
}).onConflictDoUpdate({
       target : categories.slug,
       set:{
              name:'Lip + Cheek'
       }
}).returning()


/////set cataologe

const [setsCategory] = await db.insert(categories).values({
       slug : 'sets',
       name : 'sets'
}).onConflictDoUpdate({
       target : categories.slug,
       set: {
              name:'sets'
       }
}).returning()

//// collection award winners catelog category

const [awardWinnersCollection] = await db.insert(collections).values({
        slug: 'award-winners',
    name: 'Award Winners',
}).onConflictDoUpdate({
       target : collections.slug,
       set : {
              name: 'Award Winners'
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

///// lip + cheek products
const lipCheekProducts = [
  {
    slug: 'pocket-blush',
    name: 'Pocket Blush',
    tagline: 'Cream blush for lips and cheeks',
    description: 'A creamy, buildable color designed for lips and cheeks.',
    type: 'single',
    badge: 'New',
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'peptide-lip-shape',
    name: 'Peptide Lip Shape',
    tagline: 'Lip liner and treatment',
    description: 'A conditioning lip pencil designed to define and shape the lips.',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'pocket-bronze',
    name: 'Pocket Bronze',
    tagline: 'Cream bronzer for face',
    description: 'A creamy, buildable bronzer designed to warm and define the complexion.',
    type: 'single',
    badge: 'New',
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'peptide-lip-tint',
    name: 'Peptide Lip Tint',
    tagline: 'A tinted peptide lip treatment',
    description: 'A nourishing lip treatment with a sheer wash of color.',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'pocket-pearl',
    name: 'Pocket Pearl',
    tagline: 'Cream highlighter',
    description: 'A creamy highlighter designed to add a soft, luminous finish.',
    type: 'single',
    badge: 'New',
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'pocket-plush',
    name: 'Pocket Plush',
    tagline: 'Cream blush',
    description: 'A creamy blush designed to add buildable color to the cheeks.',
    type: 'single',
    badge: 'New',
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'peptide-lip-treatment',
    name: 'Peptide Lip Treatment',
    tagline: 'The nourishing lip layer',
    description: 'A nourishing peptide lip treatment for soft, hydrated lips.',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
  {
    slug: 'peptide-lip-boost',
    name: 'Peptide Lip Boost',
    tagline: 'Plumping lip mask',
    description: 'A rich peptide lip treatment designed to hydrate and visibly plump lips.',
    type: 'single',
    badge: null,
    isExclusive: false,
    isActive: true,
  },
]

// /skin products variant 

const skinVariants = [
  // The Winter Skin Set
  {
    productId: 1,
    sku: 'RH-WINTER-SKIN-SET',
    size: null,
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // Glazing Milk
  {
    productId: 2,
    sku: 'RH-GLAZING-MILK-BIG',
    size: 'Big',
    shadeName: null,
    scent: null,
    isActive: true,
  },
  {
    productId: 2,
    sku: 'RH-GLAZING-MILK-LITTLE',
    size: 'Little',
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // Glazing Mist
  {
    productId: 3,
    sku: 'RH-GLAZING-MIST-BIG',
    size: 'Big',
    shadeName: null,
    scent: null,
    isActive: true,
  },
  {
    productId: 3,
    sku: 'RH-GLAZING-MIST-LITTLE',
    size: 'Little',
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // Barrier Butter
  {
    productId: 4,
    sku: 'RH-BARRIER-BUTTER-BIG',
    size: 'Big',
    shadeName: null,
    scent: null,
    isActive: true,
  },
  {
    productId: 4,
    sku: 'RH-BARRIER-BUTTER-LITTLE',
    size: 'Little',
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // Peptide Lip Treatment
  {
    productId: 5,
    sku: 'RH-LIP-TREATMENT-STRAWBERRY',
    size: null,
    shadeName: null,
    scent: 'Strawberry Glaze',
    isActive: true,
  },
  {
    productId: 5,
    sku: 'RH-LIP-TREATMENT-VANILLA',
    size: null,
    shadeName: null,
    scent: 'Rhode Vanilla',
    isActive: true,
  },
  {
    productId: 5,
    sku: 'RH-LIP-TREATMENT-CARAMEL',
    size: null,
    shadeName: null,
    scent: 'Salted Caramel',
    isActive: true,
  },
  {
    productId: 5,
    sku: 'RH-LIP-TREATMENT-UNSCENTED',
    size: null,
    shadeName: null,
    scent: 'Unscented',
    isActive: true,
  },
  {
    productId: 5,
    sku: 'RH-LIP-TREATMENT-WATERMELON',
    size: null,
    shadeName: null,
    scent: 'Watermelon Slice',
    isActive: true,
  },

  // Caffeine Reset
  {
    productId: 6,
    sku: 'RH-CAFFEINE-RESET-BIG',
    size: 'Big',
    shadeName: null,
    scent: null,
    isActive: true,
  },
  {
    productId: 6,
    sku: 'RH-CAFFEINE-RESET-LITTLE',
    size: 'Little',
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // Peptide Eye Prep
  {
    productId: 7,
    sku: 'RH-EYE-PREP-RHODE-LOGO',
    size: null,
    shadeName: 'rhode logo',
    scent: null,
    isActive: true,
  },
  {
    productId: 7,
    sku: 'RH-EYE-PREP-R-ICON',
    size: null,
    shadeName: 'r icon',
    scent: null,
    isActive: true,
  },

  // Peptide Glazing Fluid
  {
    productId: 8,
    sku: 'RH-GLAZING-FLUID-BIG',
    size: 'Big',
    shadeName: null,
    scent: null,
    isActive: true,
  },
  {
    productId: 8,
    sku: 'RH-GLAZING-FLUID-LITTLE',
    size: 'Little',
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // Spotwear
  {
    productId: 9,
    sku: 'RH-SPOTWEAR-DAISY',
    size: null,
    shadeName: 'Daisy',
    scent: null,
    isActive: true,
  },
  {
    productId: 9,
    sku: 'RH-SPOTWEAR-BUBBLE',
    size: null,
    shadeName: 'Bubble',
    scent: null,
    isActive: true,
  },
  {
    productId: 9,
    sku: 'RH-SPOTWEAR-SHROOM',
    size: null,
    shadeName: 'Shroom',
    scent: null,
    isActive: true,
  },
  {
    productId: 9,
    sku: 'RH-SPOTWEAR-CURVE',
    size: null,
    shadeName: 'Curve',
    scent: null,
    isActive: true,
  },
  {
    productId: 9,
    sku: 'RH-SPOTWEAR-JELLY-BEAN',
    size: null,
    shadeName: 'Jelly Bean',
    scent: null,
    isActive: true,
  },

  // Peptide Lip Boost
  {
    productId: 10,
    sku: 'RH-LIP-BOOST-CHERRY-VANILLA-COLA',
    size: null,
    shadeName: null,
    scent: 'Cherry Vanilla Cola',
    isActive: true,
  },
  {
    productId: 10,
    sku: 'RH-LIP-BOOST-SUGARMINT',
    size: null,
    shadeName: null,
    scent: 'Sugarmint',
    isActive: true,
  },
  {
    productId: 10,
    sku: 'RH-LIP-BOOST-UNSCENTED',
    size: null,
    shadeName: null,
    scent: 'Unscented',
    isActive: true,
  },

  // The Refresh Set
  {
    productId: 11,
    sku: 'RH-REFRESH-SET',
    size: null,
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // The Rhode Kit
  {
    productId: 12,
    sku: 'RH-RHODE-KIT',
    size: null,
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // Highlight Milk
{
  productId: 13,
  sku: 'RH-HIGHLIGHT-MILK-01',
  size: null,
  shadeName: '01',
  shadeColor: '#E8C1C9',
  scent: null,
  isActive: true,
},
{
  productId: 13,
  sku: 'RH-HIGHLIGHT-MILK-02',
  size: null,
  shadeName: '02',
  shadeColor: '#E8D2A9',
  scent: null,
  isActive: true,
},
{
  productId: 13,
  sku: 'RH-HIGHLIGHT-MILK-03',
  size: null,
  shadeName: '03',
  shadeColor: '#C99A70',
  scent: null,
  isActive: true,
},
{
  productId: 13,
  sku: 'RH-HIGHLIGHT-MILK-04',
  size: null,
  shadeName: '04',
  shadeColor: '#A87550',
  scent: null,
  isActive: true,
},
  // Barrier Restore Cream
  {
    productId: 14,
    sku: 'RH-BRC-BIG',
    size: 'Big',
    shadeName: null,
    scent: null,
    isActive: true,
  },
  {
    productId: 14,
    sku: 'RH-BRC-LITTLE',
    size: 'Little',
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // The Spotwear Trio
  {
    productId: 15,
    sku: 'RH-SPOTWEAR-TRIO',
    size: null,
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // Pineapple Refresh
  {
    productId: 16,
    sku: 'RH-PINEAPPLE-REFRESH-BIG',
    size: 'Big',
    shadeName: null,
    scent: null,
    isActive: true,
  },
  {
    productId: 16,
    sku: 'RH-PINEAPPLE-REFRESH-LITTLE',
    size: 'Little',
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // The Barrier Set
  {
    productId: 17,
    sku: 'RH-BARRIER-SET',
    size: null,
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // The Lip Boost Set
  {
    productId: 18,
    sku: 'RH-LIP-BOOST-SET',
    size: null,
    shadeName: null,
    scent: null,
    isActive: true,
  },

  // The Travel Set
  {
    productId: 19,
    sku: 'RH-TRAVEL-SET',
    size: null,
    shadeName: null,
    scent: null,
    isActive: true,
  },
]


///// cheek lip variants
const cheekLipVariants = [
  // Pocket Blush
  // Pocket Blush
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-PIGGY',
  shadeName: 'Piggy',
  shadeColor: '#E8A6B5',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-SPRINKLE',
  shadeName: 'Sprinkle',
  shadeColor: '#D995A8',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-JUICE-BOX',
  shadeName: 'Juice Box',
  shadeColor: '#E83F78',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-SPICY-MARG',
  shadeName: 'Spicy Marg',
  shadeColor: '#EF765E',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-FRECKLE',
  shadeName: 'Freckle',
  shadeColor: '#D99578',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-TAN-LINE',
  shadeName: 'Tan Line',
  shadeColor: '#B97970',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-TEACUP',
  shadeName: 'Teacup',
  shadeColor: '#B83268',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-SLEEPY-GIRL',
  shadeName: 'Sleepy Girl',
  shadeColor: '#A87991',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-TOASTED-TEDDY',
  shadeName: 'Toasted Teddy',
  shadeColor: '#A85D3E',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-SUN-SOAK',
  shadeName: 'Sun Soak',
  shadeColor: '#D96B36',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-PLUM',
  shadeName: 'Plum',
  shadeColor: '#783D65',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-DATE-CAKE',
  shadeName: 'Date Cake',
  shadeColor: '#A83F50',
  scent: null,
  size: null,
  isActive: true,
},
{
  productId: 210,
  sku: 'RH-POCKET-BLUSH-CANDY-APPLE',
  shadeName: 'Candy Apple',
  shadeColor: '#C94B55',
  scent: null,
  size: null,
  isActive: true,
},

  // Peptide Lip Shape
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-LIFT',
    shadeName: 'Lift',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-PUSH',
    shadeName: 'Push',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-PRESS',
    shadeName: 'Press',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-BEND',
    shadeName: 'Bend',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-SQUEEZE',
    shadeName: 'Squeeze',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-LUNGE',
    shadeName: 'Lunge',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-TWIST',
    shadeName: 'Twist',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-BALANCE',
    shadeName: 'Balance',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-LEAN',
    shadeName: 'Lean',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-JUMP',
    shadeName: 'Jump',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-STRETCH',
    shadeName: 'Stretch',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-FLEX',
    shadeName: 'Flex',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-SPIN',
    shadeName: 'Spin',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 211,
    sku: 'RH-PEPTIDE-LIP-SHAPE-MOVE',
    shadeName: 'Move',
    scent: null,
    size: null,
    isActive: true,
  },

  // Pocket Bronze
  {
    productId: 279,
    sku: 'RH-POCKET-BRONZE-PEBBLE',
    shadeName: 'Pebble',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 279,
    sku: 'RH-POCKET-BRONZE-SIP',
    shadeName: 'Sip',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 279,
    sku: 'RH-POCKET-BRONZE-SUNBED',
    shadeName: 'Sunbed',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 279,
    sku: 'RH-POCKET-BRONZE-BAKE',
    shadeName: 'Bake',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 279,
    sku: 'RH-POCKET-BRONZE-SHADE',
    shadeName: 'Shade',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 279,
    sku: 'RH-POCKET-BRONZE-DRENCH',
    shadeName: 'Drench',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 279,
    sku: 'RH-POCKET-BRONZE-ANKLET',
    shadeName: 'Anklet',
    scent: null,
    size: null,
    isActive: true,
  },
  {
    productId: 279,
    sku: 'RH-POCKET-BRONZE-PLUNGE',
    shadeName: 'Plunge',
    scent: null,
    size: null,
    isActive: true,
  },

  // Peptide Lip Tint
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-SWEET-PEA-SCENTED',
    shadeName: 'Sweet Pea',
    scent: 'Scented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-JELLY-BEAN-SCENTED',
    shadeName: 'Jelly Bean',
    scent: 'Scented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-RIBBON-SCENTED',
    shadeName: 'Ribbon',
    scent: 'Scented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-PRETZEL-SCENTED',
    shadeName: 'Pretzel',
    scent: 'Scented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-TOAST-SCENTED',
    shadeName: 'Toast',
    scent: 'Scented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-SALTY-TAN-SCENTED',
    shadeName: 'Salty Tan',
    scent: 'Scented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-RASPBERRY-JELLY-SCENTED',
    shadeName: 'Raspberry Jelly',
    scent: 'Scented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-PBJ-SCENTED',
    shadeName: 'PBJ',
    scent: 'Scented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-ESPRESSO-SCENTED',
    shadeName: 'Espresso',
    scent: 'Scented',
    size: null,
    isActive: true,
  },

  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-RIBBON-UNSCENTED',
    shadeName: 'Ribbon',
    scent: 'Unscented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-TOAST-UNSCENTED',
    shadeName: 'Toast',
    scent: 'Unscented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-SALTY-TAN-UNSCENTED',
    shadeName: 'Salty Tan',
    scent: 'Unscented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-RASPBERRY-JELLY-UNSCENTED',
    shadeName: 'Raspberry Jelly',
    scent: 'Unscented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-PBJ-UNSCENTED',
    shadeName: 'PBJ',
    scent: 'Unscented',
    size: null,
    isActive: true,
  },
  {
    productId: 280,
    sku: 'RH-PEPTIDE-LIP-TINT-ESPRESSO-UNSCENTED',
    shadeName: 'Espresso',
    scent: 'Unscented',
    size: null,
    isActive: true,
  },
]

const shadeColorByName = {
  // Pocket Bronze
  Pebble: '#B98770',
  Sip: '#B77B55',
  Sunbed: '#A96D49',
  Bake: '#956044',
  Shade: '#82503D',
  Drench: '#704333',
  Anklet: '#59352B',
  Plunge: '#452B25',

  // Peptide Lip Shape
  Lift: '#C98D91',
  Push: '#B99A83',
  Press: '#A8757D',
  Bend: '#C49A7E',
  Squeeze: '#897568',
  Lunge: '#B58A7C',
  Twist: '#98715D',
  Balance: '#95664B',
  Lean: '#81533D',
  Jump: '#603A2E',
  Stretch: '#79513F',
  Flex: '#684333',
  Spin: '#684052',
  Move: '#503A38',

  // Peptide Lip Tint
  'Sweet Pea': '#D99BA9',
  'Jelly Bean': '#E7A0B2',
  Ribbon: '#D99AA8',
  Pretzel: '#A9787C',
  Toast: '#A87570',
  'Salty Tan': '#B58A91',
  'Raspberry Jelly': '#9C405A',
  PBJ: '#875044',
  Espresso: '#56382F',
};


/////variant price rows 
const variantPrice = [
  // The Winter Skin Set
  { variantId: 1, currency: 'EUR', amount: 11200 },

  // Glazing Milk
  { variantId: 2, currency: 'EUR', amount: 4200 },
  { variantId: 3, currency: 'EUR', amount: 2600 },

  // Glazing Mist
  { variantId: 4, currency: 'EUR', amount: 3900 },
  { variantId: 5, currency: 'EUR', amount: 2600 },

  // Barrier Butter
  { variantId: 6, currency: 'EUR', amount: 4700 },
  { variantId: 7, currency: 'EUR', amount: 2900 },

  // Peptide Lip Treatment
  { variantId: 8, currency: 'EUR', amount: 2600 },
  { variantId: 9, currency: 'EUR', amount: 2600 },
  { variantId: 10, currency: 'EUR', amount: 2600 },
  { variantId: 11, currency: 'EUR', amount: 2600 },
  { variantId: 12, currency: 'EUR', amount: 2600 },

  // Caffeine Reset
  { variantId: 13, currency: 'EUR', amount: 5000 },
  { variantId: 14, currency: 'EUR', amount: 2900 },

  // Peptide Eye Prep
  { variantId: 15, currency: 'EUR', amount: 3300 },
  { variantId: 16, currency: 'EUR', amount: 3300 },

  // Peptide Glazing Fluid
  { variantId: 17, currency: 'EUR', amount: 4200 },
  { variantId: 18, currency: 'EUR', amount: 2600 },

  // Spotwear
  { variantId: 19, currency: 'EUR', amount: 2100 },
  { variantId: 20, currency: 'EUR', amount: 2100 },
  { variantId: 21, currency: 'EUR', amount: 2100 },
  { variantId: 22, currency: 'EUR', amount: 2100 },
  { variantId: 23, currency: 'EUR', amount: 2100 },

  // Peptide Lip Boost
  { variantId: 24, currency: 'EUR', amount: 3000 },
  { variantId: 25, currency: 'EUR', amount: 3000 },
  { variantId: 26, currency: 'EUR', amount: 3000 },

  // The Refresh Set
  { variantId: 27, currency: 'EUR', amount: 8300 },

  // The Rhode Kit
  { variantId: 28, currency: 'EUR', amount: 15300 },

  // Highlight Milk
  { variantId: 29, currency: 'EUR', amount: 3700 },
  { variantId: 30, currency: 'EUR', amount: 3700 },
  { variantId: 31, currency: 'EUR', amount: 3700 },
  { variantId: 32, currency: 'EUR', amount: 3700 },

  // Barrier Restore Cream
  { variantId: 33, currency: 'EUR', amount: 4200 },
  { variantId: 34, currency: 'EUR', amount: 2600 },

  // The Spotwear Trio
  { variantId: 35, currency: 'EUR', amount: 6000 },

  // Pineapple Refresh
  { variantId: 36, currency: 'EUR', amount: 3900 },
  { variantId: 37, currency: 'EUR', amount: 2600 },

  // The Barrier Set
  { variantId: 38, currency: 'EUR', amount: 11500 },

  // The Lip Boost Set
  { variantId: 39, currency: 'EUR', amount: 5800 },

  // The Travel Set
  { variantId: 40, currency: 'EUR', amount: 13700 },

    // Pocket Bronze
  { variantId: 441, currency: 'EUR', amount: 3500 },
  { variantId: 442, currency: 'EUR', amount: 3500 },
  { variantId: 443, currency: 'EUR', amount: 3500 },
  { variantId: 444, currency: 'EUR', amount: 3500 },
  { variantId: 445, currency: 'EUR', amount: 3500 },
  { variantId: 446, currency: 'EUR', amount: 3500 },
  { variantId: 447, currency: 'EUR', amount: 3500 },
  { variantId: 448, currency: 'EUR', amount: 3500 },

  // Pocket Blush
  { variantId: 489, currency: 'EUR', amount: 3200 },
  { variantId: 490, currency: 'EUR', amount: 3200 },
  { variantId: 491, currency: 'EUR', amount: 3200 },
  { variantId: 492, currency: 'EUR', amount: 3200 },
  { variantId: 493, currency: 'EUR', amount: 3200 },
  { variantId: 494, currency: 'EUR', amount: 3200 },
  { variantId: 495, currency: 'EUR', amount: 3200 },
  { variantId: 496, currency: 'EUR', amount: 3200 },
  { variantId: 497, currency: 'EUR', amount: 3200 },
  { variantId: 498, currency: 'EUR', amount: 3200 },
  { variantId: 499, currency: 'EUR', amount: 3200 },
  { variantId: 500, currency: 'EUR', amount: 3200 },
  { variantId: 501, currency: 'EUR', amount: 3200 },

  // Peptide Lip Shape
  { variantId: 502, currency: 'EUR', amount: 2400 },
  { variantId: 503, currency: 'EUR', amount: 2400 },
  { variantId: 504, currency: 'EUR', amount: 2400 },
  { variantId: 505, currency: 'EUR', amount: 2400 },
  { variantId: 506, currency: 'EUR', amount: 2400 },
  { variantId: 507, currency: 'EUR', amount: 2400 },
  { variantId: 508, currency: 'EUR', amount: 2400 },
  { variantId: 509, currency: 'EUR', amount: 2400 },
  { variantId: 510, currency: 'EUR', amount: 2400 },
  { variantId: 511, currency: 'EUR', amount: 2400 },
  { variantId: 512, currency: 'EUR', amount: 2400 },
  { variantId: 513, currency: 'EUR', amount: 2400 },
  { variantId: 514, currency: 'EUR', amount: 2400 },
  { variantId: 515, currency: 'EUR', amount: 2400 },

  // Peptide Lip Tint
  { variantId: 524, currency: 'EUR', amount: 2000 },
  { variantId: 525, currency: 'EUR', amount: 2000 },
  { variantId: 526, currency: 'EUR', amount: 2000 },
  { variantId: 527, currency: 'EUR', amount: 2000 },
  { variantId: 528, currency: 'EUR', amount: 2000 },
  { variantId: 529, currency: 'EUR', amount: 2000 },
  { variantId: 530, currency: 'EUR', amount: 2000 },
  { variantId: 531, currency: 'EUR', amount: 2000 },
  { variantId: 532, currency: 'EUR', amount: 2000 },
  { variantId: 533, currency: 'EUR', amount: 2000 },
  { variantId: 534, currency: 'EUR', amount: 2000 },
  { variantId: 535, currency: 'EUR', amount: 2000 },
  { variantId: 536, currency: 'EUR', amount: 2000 },
  { variantId: 537, currency: 'EUR', amount: 2000 },
  { variantId: 538, currency: 'EUR', amount: 2000 },
]



///// inventory rows varianbt (quantity)

const inventories = [
  { variantId: 1, quantity: 18 },
  { variantId: 2, quantity: 42 },
  { variantId: 3, quantity: 15 },
  { variantId: 4, quantity: 37 },
  { variantId: 5, quantity: 12 },
  { variantId: 6, quantity: 28 },
  { variantId: 7, quantity: 9 },
  { variantId: 8, quantity: 64 },
  { variantId: 9, quantity: 51 },
  { variantId: 10, quantity: 23 },
  { variantId: 11, quantity: 47 },
  { variantId: 12, quantity: 31 },
  { variantId: 13, quantity: 19 },
  { variantId: 14, quantity: 8 },
  { variantId: 15, quantity: 26 },
  { variantId: 16, quantity: 14 },
  { variantId: 17, quantity: 33 },
  { variantId: 18, quantity: 11 },
  { variantId: 19, quantity: 72 },
  { variantId: 20, quantity: 45 },
  { variantId: 21, quantity: 6 },
  { variantId: 22, quantity: 38 },
  { variantId: 23, quantity: 17 },
  { variantId: 24, quantity: 55 },
  { variantId: 25, quantity: 29 },
  { variantId: 26, quantity: 7 },
  { variantId: 27, quantity: 21 },
  { variantId: 28, quantity: 13 },
  { variantId: 29, quantity: 34 },
  { variantId: 30, quantity: 18 },
  { variantId: 31, quantity: 9 },
  { variantId: 32, quantity: 27 },
  { variantId: 33, quantity: 41 },
  { variantId: 34, quantity: 16 },
  { variantId: 35, quantity: 5 },
  { variantId: 36, quantity: 36 },
  { variantId: 37, quantity: 10 },
  { variantId: 38, quantity: 24 },
  { variantId: 39, quantity: 14 },
  { variantId: 40, quantity: 32 },
  // Pocket Bronze
{ variantId: 441, quantity: 50 },
{ variantId: 442, quantity: 50 },
{ variantId: 443, quantity: 50 },
{ variantId: 444, quantity: 50 },
{ variantId: 445, quantity: 50 },
{ variantId: 446, quantity: 50 },
{ variantId: 447, quantity: 50 },
{ variantId: 448, quantity: 50 },

// Pocket Blush
{ variantId: 489, quantity: 50 },
{ variantId: 490, quantity: 50 },
{ variantId: 491, quantity: 50 },
{ variantId: 492, quantity: 50 },
{ variantId: 493, quantity: 50 },
{ variantId: 494, quantity: 50 },
{ variantId: 495, quantity: 50 },
{ variantId: 496, quantity: 50 },
{ variantId: 497, quantity: 50 },
{ variantId: 498, quantity: 50 },
{ variantId: 499, quantity: 50 },
{ variantId: 500, quantity: 50 },
{ variantId: 501, quantity: 50 },

// Peptide Lip Shape
{ variantId: 502, quantity: 50 },
{ variantId: 503, quantity: 50 },
{ variantId: 504, quantity: 50 },
{ variantId: 505, quantity: 50 },
{ variantId: 506, quantity: 50 },
{ variantId: 507, quantity: 50 },
{ variantId: 508, quantity: 50 },
{ variantId: 509, quantity: 50 },
{ variantId: 510, quantity: 50 },
{ variantId: 511, quantity: 50 },
{ variantId: 512, quantity: 50 },
{ variantId: 513, quantity: 50 },
{ variantId: 514, quantity: 50 },
{ variantId: 515, quantity: 50 },

// Peptide Lip Tint
{ variantId: 524, quantity: 50 },
{ variantId: 525, quantity: 50 },
{ variantId: 526, quantity: 50 },
{ variantId: 527, quantity: 50 },
{ variantId: 528, quantity: 50 },
{ variantId: 529, quantity: 50 },
{ variantId: 530, quantity: 50 },
{ variantId: 531, quantity: 50 },
{ variantId: 532, quantity: 50 },
{ variantId: 533, quantity: 50 },
{ variantId: 534, quantity: 50 },
{ variantId: 535, quantity: 50 },
{ variantId: 536, quantity: 50 },
{ variantId: 537, quantity: 50 },
{ variantId: 538, quantity: 50 },
]

//////// bundled items rows
const bundles = [
  // The Winter Skin Set → Glazing Milk + Peptide Lip Treatment + Barrier Butter
  { bundleProductId: 1, childProductId: 2, quantity: 1 },
  { bundleProductId: 1, childProductId: 5, quantity: 1 },
  { bundleProductId: 1, childProductId: 4, quantity: 1 },

  // The Refresh Set → Glazing Milk + Peptide Glazing Fluid + Peptide Lip Treatment
  { bundleProductId: 11, childProductId: 2, quantity: 1 },
  { bundleProductId: 11, childProductId: 8, quantity: 1 },
  { bundleProductId: 11, childProductId: 5, quantity: 1 },

  // The Rhode Kit → Glazing Milk + Barrier Butter + Peptide Lip Treatment + Peptide Eye Prep
  { bundleProductId: 12, childProductId: 2, quantity: 1 },
  { bundleProductId: 12, childProductId: 4, quantity: 1 },
  { bundleProductId: 12, childProductId: 5, quantity: 1 },
  { bundleProductId: 12, childProductId: 7, quantity: 1 },

  // The Spotwear Trio → Spotwear
  { bundleProductId: 15, childProductId: 9, quantity: 3 },

  // The Barrier Set → Glazing Milk + Barrier Butter + Barrier Restore Cream
  { bundleProductId: 17, childProductId: 2, quantity: 1 },
  { bundleProductId: 17, childProductId: 4, quantity: 1 },
  { bundleProductId: 17, childProductId: 14, quantity: 1 },

  // The Lip Boost Set → Peptide Lip Boost + Peptide Lip Treatment
  { bundleProductId: 18, childProductId: 10, quantity: 1 },
  { bundleProductId: 18, childProductId: 5, quantity: 1 },

  // The Travel Set → several travel-friendly products
  { bundleProductId: 19, childProductId: 2, quantity: 1 },
  { bundleProductId: 19, childProductId: 5, quantity: 1 },
  { bundleProductId: 19, childProductId: 8, quantity: 1 },
  { bundleProductId: 19, childProductId: 10, quantity: 1 },

  
]





/////inserting to products

await db
  .insert(products)
  .values([
       ...skinProducts,
       ...lipCheekProducts
  ])
  .onConflictDoNothing({
    target: products.slug,
  })


  ////////this function works on the combined rows so first i need to get each cat rows and then make an array of them combined then use the function on them

  const skinProdoductRows = await db.select().from(products).where(
       inArray(
              products.slug,
              skinProducts.map((val)=>val.slug)
       )
  )

  const lipCheekProductRows = await db
  .select()
  .from(products)
  .where(
    inArray(
       products.slug,
       lipCheekProducts.map((val)=>val.slug)
    )
  )





  ///// sets slugs 
const setProductSlugs = [
  'the-winter-skin-set',
  'the-refresh-set',
  'the-rhode-kit',
  'the-spotwear-trio',
  'the-barrier-set',
  'the-lip-boost-set',
  'the-travel-set',
]

const awardWinnerSlugs = [
  'glazing-milk',
  'peptide-lip-treatment',
  'barrier-butter',
  'peptide-glazing-fluid',
]

  const setProductRows = await db.select().from(products).where(
       inArray(
              products.slug,
              setProductSlugs
       )
  )

  const awardWinnersRows = await db.select().from(products).where(
       inArray(
              products.slug,
              awardWinnerSlugs
       )
  )
//  = SELECT *
// FROM products
// WHERE slug IN ('pocket-blush', 'peptide-lip-shape');

// Because we need to retrieve only the specific products that belong to each category.

 function createCategoryRows(productRows, category) {
  return productRows.map((p) => ({
    productId: p.id,
    categoryId: category.id,
  }))
}

  ///now actually use the function

  /////gettign all the product rows we're gonna use to fill in the productcategories table and then for the seond parameter we use category table rows
  const categoryRows = [
  ...createCategoryRows(skinProdoductRows, skinCategory),
  ...createCategoryRows(setProductRows, setsCategory),
  ...createCategoryRows(lipCheekProductRows, lipCheekCategory),
  
  ]


  /////productcategories table inserting


await db.insert(productCategories).values(categoryRows).onConflictDoNothing()



////add the variants to the database
// await db
//   .insert(productVariants)
//   .values([
//     ...skinVariants,
//     ...cheekLipVariants,
//   ])
//   .onConflictDoNothing({
//     target: productVariants.sku,
//   }) //sku is the variant's identifier 

////add the variants to the database
await db
  .insert(productVariants)
  .values([
    ...skinVariants,
    ...cheekLipVariants,
  ])
  .onConflictDoNothing({
    target: productVariants.sku,
  }) // sku is the variant's identifier

// Update existing Pocket Blush variants with their shade colors
// Update existing variants with their shade colors
for (const variant of [...skinVariants, ...cheekLipVariants]) {
  const shadeColor =
    variant.shadeColor ?? shadeColorByName[variant.shadeName];

  if (!shadeColor) continue;

  await db
    .update(productVariants)
    .set({ shadeColor })
    .where(eq(productVariants.sku, variant.sku));
}

/////add variantPrices to thw database

await db.insert(variantPrices)
.values(variantPrice)
.onConflictDoNothing()


///// add inventoryRows to inventory table
await db.insert(inventory).values(inventories).onConflictDoNothing()

////// add bundled items rows to bundled_item table

await db.insert(bundleItems).values(bundles).onConflictDoNothing()

//// insert into collectionproducts

await db.insert(collectionProducts).values(
  awardWinnersRows.map((val, index) => ({
    collectionId: awardWinnersCollection.id,
    productId: val.id,
    position: index,
  }))
).onConflictDoNothing()




const accordionContent = {
  'the-winter-skin-set': [
    {
      title: 'The set',
      content: 'A curated collection of skincare essentials designed to bring together hydration, nourishment, and everyday skin comfort. This limited-edition set makes it easy to build a simple routine or discover several products in one collection.',
    },
    {
      title: 'How to use',
      content: 'Start with your lightweight skincare products and gradually layer richer formulas. Apply each product according to its individual use, allowing it to settle before moving on to the next step.',
    },
  ],
  'glazing-milk': [
    {
      title: 'About the product',
      content: 'A lightweight facial essence created to add a layer of hydration to your daily skincare routine. Its milky texture spreads easily across the skin and works as a comfortable first step before applying serums and moisturizers.',
    },
    {
      title: 'How to use',
      content: 'After cleansing, dispense an appropriate amount into your hands and gently press it onto your face and neck. Allow it to absorb before continuing with your serum, moisturizer, and sunscreen.',
    },
  ],
  'glazing-mist': [
    {
      title: 'About the product',
      content: 'A refreshing facial spray designed to provide a quick boost of hydration throughout the day. Its convenient spray format makes it easy to incorporate into your morning routine or use whenever your skin needs a refreshing layer.',
    },
    {
      title: 'How to use',
      content: 'Hold the bottle at a comfortable distance from your face and mist evenly over clean skin. You can also use it throughout the day whenever you want to refresh your skin. Allow the mist to settle before applying other products.',
    },
  ],
  'barrier-butter': [
    {
      title: 'About the product',
      content: 'A rich moisturizing balm designed for moments when your skin needs an extra layer of comfort. Its more substantial texture makes it a suitable final step in a skincare routine, helping leave skin feeling soft and nourished.',
    },
    {
      title: 'How to use',
      content: 'Warm a small amount between your fingertips and gently apply it to areas that need additional moisture. Use it as the final step of your skincare routine, adjusting the amount depending on your skin’s needs.',
    },
  ],
  'peptide-lip-treatment': [
    {
      title: 'About the product',
      content: 'A nourishing lip treatment designed to keep lips feeling soft, smooth, and comfortable. Available in different scent options, it can be worn as part of your everyday routine or whenever your lips need an extra layer of care.',
    },
    {
      title: 'How to use',
      content: 'Apply directly to clean lips whenever needed. Wear it alone for a comfortable, glossy finish or layer it over your favorite lip color for additional shine.',
    },
  ],
  'caffeine-reset': [
    {
      title: 'About the product',
      content: 'A sculpting cream mask created as a dedicated step in your skincare routine. Its creamy format makes application easy and gives your routine a more focused, treatment-style moment.',
    },
    {
      title: 'How to use',
      content: 'Apply an even layer to the desired areas of clean skin, following the product directions. Avoid the immediate eye area unless the product instructions specifically allow it. Remove or leave on as directed on the packaging.',
    },
  ],
  'peptide-eye-prep': [
    {
      title: 'About the product',
      content: 'A convenient eye-care treatment featuring individually shaped eye patches. Designed to make your skincare routine feel a little more intentional, these patches offer an easy way to incorporate an additional care step.',
    },
    {
      title: 'How to use',
      content: 'Place the patches beneath clean, dry eyes and adjust them until comfortable. Leave them on for the duration specified on the packaging, then remove and gently pat any remaining product into the skin.',
    },
  ],
  'peptide-glazing-fluid': [
    {
      title: 'About the product',
      content: 'A lightweight gel serum designed to add hydration and a dewy-looking finish to the skin. Its fluid texture makes it easy to layer with other skincare products without making your routine feel unnecessarily heavy.',
    },
    {
      title: 'How to use',
      content: 'Apply a small amount to clean skin after your essence. Gently spread across the face and allow it to absorb before following with moisturizer. Use in your morning or evening routine.',
    },
  ],
  'spotwear': [
    {
      title: 'About the product',
      content: 'A collection of hydrocolloid pimple patches designed to cover individual blemishes. The different shapes add a playful element to a practical skincare step while providing a convenient option for targeted coverage.',
    },
    {
      title: 'How to use',
      content: 'Start with clean, completely dry skin. Select a patch that comfortably covers the desired area and press it gently into place. Follow the packaging directions for wear time and removal.',
    },
  ],
  'peptide-lip-boost': [
    {
      title: 'About the product',
      content: 'A rich lip mask designed to give lips a more conditioned and comfortable feel. Its treatment-focused format makes it a useful addition to an evening routine or whenever you want a more intensive lip-care step.',
    },
    {
      title: 'How to use',
      content: 'Apply a generous layer directly to clean lips. Wear it as part of your nighttime routine or use a smaller amount throughout the day whenever your lips need additional moisture.',
    },
  ],
  'the-refresh-set': [
    {
      title: 'The set',
      content: 'A collection of three hydrating skincare essentials brought together for a streamlined daily routine. The combination makes it easier to build a consistent sequence of skincare steps without having to select each product separately.',
    },
    {
      title: 'How to use',
      content: 'Begin with the lightest product and work toward richer textures. Follow the individual directions for each item and finish your morning routine with sunscreen.',
    },
  ],
  'the-rhode-kit': [
    {
      title: 'The set',
      content: 'Four everyday skincare essentials collected into one convenient kit. Designed around a simple routine, the selection brings together different skincare steps that can be used together or incorporated into an existing routine.',
    },
    {
      title: 'How to use',
      content: 'Use the products in order of texture, beginning with lighter formulas and finishing with richer moisturizing products. Follow each product’s individual instructions and adjust the routine to suit your preferences.',
    },
  ],
  'highlight-milk': [
    {
      title: 'About the product',
      content: 'A multipurpose luminizer designed to add a luminous finish to the complexion. Its different shade options make it easy to explore a range of looks, from a subtle highlight to a more noticeable glow.',
    },
    {
      title: 'How to use',
      content: 'Apply a small amount to the high points of the face, such as the cheekbones, brow bones, or bridge of the nose. Blend gently with your fingertips and build gradually until you reach your preferred finish.',
    },
  ],
  'barrier-restore-cream': [
    {
      title: 'About the product',
      content: 'A daily moisturizer designed to provide a comfortable final layer in your skincare routine. Its creamy format makes it easy to distribute across the face, leaving skin feeling moisturized and ready for the next part of your day.',
    },
    {
      title: 'How to use',
      content: 'Apply evenly to clean skin after your serum or essence. Gently massage across the face and neck until absorbed. Use morning and evening, and follow your morning routine with sunscreen.',
    },
  ],
  'the-spotwear-trio': [
    {
      title: 'The set',
      content: 'A three-piece collection of Spotwear patches that lets you choose your preferred shapes. It offers a convenient way to keep different patch styles together so you can select the one that best fits the area you want to cover.',
    },
    {
      title: 'How to use',
      content: 'Choose a patch from the set and apply it to clean, dry skin. Press gently around the edges to help it stay in place. Follow the individual product directions for wear time and removal.',
    },
  ],
  'pineapple-refresh': [
    {
      title: 'About the product',
      content: 'A daily facial cleanser designed to be the starting point of a skincare routine. Its cleanser format makes it suitable for a simple morning or evening cleansing step before applying your other skincare products.',
    },
    {
      title: 'How to use',
      content: 'Wet your face with lukewarm water and apply the cleanser according to the packaging directions. Gently massage over the face, avoiding the eye area, and rinse thoroughly before continuing with your routine.',
    },
  ],
  'the-barrier-set': [
    {
      title: 'The set',
      content: 'A three-product skincare collection focused on moisturizing and everyday skin comfort. The products are brought together to create a simple routine with different textures and steps that complement one another.',
    },
    {
      title: 'How to use',
      content: 'Begin with the lighter skincare formulas and follow with the richer moisturizing products. Use each product according to its individual instructions and finish your morning routine with sunscreen.',
    },
  ],
  'the-lip-boost-set': [
    {
      title: 'The set',
      content: 'A lip-care collection bringing together peptide lip treatments in a convenient set. It is designed for anyone who enjoys keeping lip-care essentials close at hand and incorporating them into both daytime and nighttime routines.',
    },
    {
      title: 'How to use',
      content: 'Apply the lip treatment directly whenever needed. Use a comfortable layer during the day or apply a more generous amount as part of your evening routine.',
    },
  ],
  'the-travel-set': [
    {
      title: 'The set',
      content: 'A collection of six travel-friendly essentials designed to make your skincare routine easier to take along. The compact selection brings together different product types in one convenient kit for everyday use and travel.',
    },
    {
      title: 'How to use',
      content: 'Incorporate the products into your usual routine, following the directions for each individual item. Keep the products organized together so your skincare essentials are easy to access while travelling.',
    },
  ],
  'pocket-blush': [
    {
      title: 'About the product',
      content: 'A creamy, buildable color product designed for both lips and cheeks. Its compact format makes it easy to carry around, while the range of shades offers options for creating soft everyday color or a more noticeable finish.',
    },
    {
      title: 'How to use',
      content: 'Apply a small amount to the cheeks and blend with your fingertips. Build the color gradually until you reach your preferred intensity. It can also be applied to the lips for a coordinated look.',
    },
  ],
  'peptide-lip-shape': [
    {
      title: 'About the product',
      content: 'A lip liner and treatment designed to define the shape of the lips while fitting naturally into a makeup routine. The range of shades offers different options for creating subtle definition or a more structured lip look.',
    },
    {
      title: 'How to use',
      content: 'Trace along the natural lip line, starting at the center and working outward. Blend slightly inward for a softer look or use it to define the edges before applying your preferred lip product.',
    },
  ],
  'pocket-bronze': [
    {
      title: 'About the product',
      content: 'A creamy bronzer designed to add warmth and dimension to the complexion. Its buildable format allows you to create a subtle sun-warmed effect or gradually develop more definition using your preferred shade.',
    },
    {
      title: 'How to use',
      content: 'Apply a small amount to areas where you naturally want warmth and dimension, such as the cheeks and forehead. Blend with your fingertips or a makeup brush and build gradually.',
    },
  ],
  'peptide-lip-tint': [
    {
      title: 'About the product',
      content: 'A tinted lip treatment that combines a wash of color with a comfortable lip-care step. Available in a selection of shades and scent options, it offers an easy way to add color without making your routine complicated.',
    },
    {
      title: 'How to use',
      content: 'Apply directly to clean lips and spread evenly. Add another layer to build the color intensity or wear a single layer for a softer finish. Reapply whenever desired.',
    },
  ],
  'pocket-pearl': [
    {
      title: 'About the product',
      content: 'A creamy highlighter designed to add a soft, luminous finish to the skin. Its compact format makes it convenient for quick application, while its buildable texture allows you to control how subtle or noticeable the glow appears.',
    },
    {
      title: 'How to use',
      content: 'Dab a small amount onto the high points of your face, including the cheekbones and brow bones. Blend gently with your fingertips and layer gradually to achieve your preferred level of luminosity.',
    },
  ],
  'pocket-plush': [
    {
      title: 'About the product',
      content: 'A creamy blush designed to add buildable color to the cheeks. Its compact format makes it easy to carry and apply throughout the day, with the option to create anything from a subtle flush to a more expressive color look.',
    },
    {
      title: 'How to use',
      content: 'Apply a small amount to the apples of your cheeks and blend outward. Build the color in light layers until you achieve your preferred intensity. Blend the edges for a seamless finish.',
    },
  ],
}

const shippingDetails = {
  title: 'Shipping & returns',
  content: 'Orders are processed according to the store’s current fulfillment schedule. Shipping availability, delivery estimates, and applicable charges are confirmed at checkout. For returns, items must meet the store’s return conditions and be submitted within the stated return period. Please refer to the store’s shipping and returns policy for complete information.',
}

const productRows = await db.select().from(products)

const accordionRows = productRows.flatMap((product) => {
  const sections = accordionContent[product.slug]

  if (!sections) return []

  return [...sections, shippingDetails].map((section, index) => ({
    productId: product.id,
    title: section.title,
    content: section.content,
    position: index,
  }))
})

await db.delete(productDetails)

if (accordionRows.length > 0) {
  await db.insert(productDetails).values(accordionRows)
}




















///////ending the client
       await client.end()
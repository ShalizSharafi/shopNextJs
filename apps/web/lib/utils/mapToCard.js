// - slug → href (prefixed with /products/)
// - image → primaryImage
// - name → name
// - description → description
// - price → price
// - badge → badge

const cardTypes = {
       products:{
               href: (item) => `/products/${item.slug}`,
    primaryImage: "image",
    name: "name",
    description: "description",
    price: "price",
    badge: "badge",
    id: "id",
       },
       // we'll add other types here 
}


export  function mapToCard(item, cardType) {
  const mapping = cardTypes[cardType]
 if(!mapping) {
        throw new Error(`Unknown card type: ${cardType}`);
 }

 return Object.fromEntries( //The purpose of this code is to create a new object using the mapping configuration.
       Object.entries(mapping).map(([key,value])=>[
              key,
              typeof value === "function" ? value(item) : item[value],
       ])
 )
}//link


// Object.entries(mapping)
// It converts an object into an array of key-value pairs.

// For example, our mapping is:
// {
//   href: (item) => `/products/${item.slug}`,
//   primaryImage: "image",
//   name: "name",
//   price: "price"
// }


// Object.entries(mapping) produces:
// [
//   ["href", (item) => `/products/${item.slug}`],
//   ["primaryImage", "image"],
//   ["name", "name"],
//   ["price", "price"]
// ]

// Object.fromEntries()
// This converts that array back into an object:
// {
//   href: "/products/glazing-milk",
//   primaryImage: null,
//   name: "Glazing Milk",
//   price: 30
// }
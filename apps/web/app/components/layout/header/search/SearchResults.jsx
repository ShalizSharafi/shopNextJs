import React from 'react'
import Link from 'next/link'

export default function SearchResults({isLoading,isError,searchResults}) {
  return (
               
  <section className="mt-4">
    <h3 className="font-bold">search results:</h3>

    {isLoading && <p>Searching...</p>}

    {isError && <p>Something went wrong. Please try again.</p>}

    {!isLoading && !isError && searchResults.length === 0 && (
      <p>No products found.</p>
    )}

    {searchResults.map((product) => (
      <Link
        key={product.id}
        href={`/products/${product.slug}`}
        className="block py-2 underline-offset-4 hover:underline"
      >
        {product.name}
      </Link>
    ))}
  </section>
  )
}

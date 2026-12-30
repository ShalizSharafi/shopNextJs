import React from 'react'

import ProductCard from "@rhode-shop/ui/components/ProductCard";

export default function CategoryProductGrid({ products = [] }) {
  return (
    <div className="grid grid-cols-1 gap-3 px-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 lg:px-7">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}
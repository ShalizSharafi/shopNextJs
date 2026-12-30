
"use client";

import Hero from "../home/hero/Hero";
import ProductCarousel from "@rhode-shop/ui/components/ProductCarousel";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api/getProducts";
import PromoFeatures from "../home/PromoFeatures/PromoFeatures";

export default function HomepageLayout({ label }) {
  const {
    data: products = [],
    isError,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["carousel-products"],
    queryFn: getProducts,
  });

  return (
    <section className="flex w-full flex-wrap gap-8 *:w-full">
      <Hero />

      {isLoading && <p>Loading products...</p>}

      {isError && <p>{error.message}</p>}

      {!isLoading && !isError && (
        <ProductCarousel products={products} label={label} />
      )}

      <PromoFeatures />
    </section>
  );
}



// 1. .map() loops through the API products.
// 2. mapToCard() transforms each product.
// 3. ProductCarousel receives an array with the exact props ProductCard expects.
"use client";

import Hero from "../home/hero/Hero";
import ProductCarousel from "@rhode-shop/ui/components/ProductCarousel";
import RevealSection from "@rhode-shop/ui/components/RevealSection";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api/getProducts";
import PromoFeatures from "../home/PromoFeatures/PromoFeatures";
import HomeCarouselSkeleton from "./HomeCarouselSkeleton";

export default function HomepageLayout({ label }) {
  const {
  data,
  isError,
  isLoading,
  error,
} = useQuery({
  queryKey: ["carousel-products"],
  queryFn: getProducts,
});

const products = data?.products ?? [];

  return (
    <main className="flex w-full flex-wrap gap-8 *:w-full">
      <RevealSection>
        <Hero />
      </RevealSection>

      <RevealSection>
        {isLoading && <HomeCarouselSkeleton/>}

        {isError && <p>{error.message}</p>}

        {!isLoading && !isError && (
          <ProductCarousel products={products} label={label} />
        )}
      </RevealSection>

      <RevealSection>
        <PromoFeatures />
      </RevealSection>
    </main>
  );
}
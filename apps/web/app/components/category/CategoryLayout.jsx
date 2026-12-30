'use client'
import Hero from "../home/hero/Hero";
import CategoryControls from "./CategoryControls";
import { useState } from "react";
import CategoryGrid from "./CategoryGrid";
import { useQuery } from "@tanstack/react-query";
import { getCategoryProducts } from "@/lib/api/getCategoryProducts";
import { getCollectionProducts } from "@/lib/api/getCollectionProducts";

const CATEGORY_HERO =
  "https://res.cloudinary.com/iwrg4tym/image/upload/v1798634922/rhode-shop/promos/category-hero.jpg";

export default function CategoryLayout({ category }) {
         const [sortBy, setSortBy] = useState("featured");
         const isAwardWinners = category === 'award-winners'
         const {data : products = [],isLoading, isError,} = useQuery({
          queryKey:[isAwardWinners ? 'award-winners' :'category-products', category],
          queryFn : async()=>{
            if(isAwardWinners){
              const collections = await getCollectionProducts();
              return(
                collections.find((c)=>c.slug === 'award-winners')?.products ?? []
              )
            }
            return getCategoryProducts(category)
          },


         })

  return (
    <main className="w-full">
      <Hero
        mediaSrc={CATEGORY_HERO}
        mediaType="image"
        mediaAlt="Rhode collection campaign"
        content={false}
        buttonLabel={null}
      />
      <CategoryControls category={category} sortBy={sortBy} onSortChange={setSortBy}/>

      {isLoading ? (
        <p className="px-3 lg:px-7  py-10">Loading products...</p>
      ) : isError ? (
       <p>Couldn&apos;t load products.</p>
      ) : (
        <CategoryGrid products={products} />
      )}
    </main>
  );
}
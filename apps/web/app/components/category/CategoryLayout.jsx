'use client'
import Hero from "../home/hero/Hero";
import CategoryControls from "./CategoryControls";
import { useState, useEffect } from "react";
import CategoryGrid from "./CategoryGrid";
import { useQuery } from "@tanstack/react-query";
import { getCategoryProducts } from "@/lib/api/getCategoryProducts";
import { getCollectionProducts } from "@/lib/api/getCollectionProducts";
import RevealSection from "@rhode-shop/ui/components/RevealSection";
import Pagination from "./Pagination";
import CategorySkeleton from "./CategorySkeleton";

const CATEGORY_HERO =
  "https://res.cloudinary.com/iwrg4tym/image/upload/v1798634922/rhode-shop/promos/category-hero.jpg";

export default function CategoryLayout({ category }) {
         const [sortBy, setSortBy] = useState("name-asc");
         const isAwardWinners = category === "award-winners";
         const limit = 9;

const [page, setPage] = useState({
  category,
  number: 1,
});

const currentPage = page.category === category ? page.number : 1;

function handlePageChange(newPage) {
  setPage({
    category,
    number: newPage,
  });
}
         ////use query for products
         const {
  data,
  isLoading,
  isError,
} = useQuery({
  queryKey: [
    isAwardWinners ? "award-winners" : "category-products",
    category,
    currentPage,limit, sortBy,
  ],
  queryFn: async () => {
    if (isAwardWinners) {
      return getCollectionProducts("award-winners", currentPage,limit,sortBy);
    }

    return getCategoryProducts(category, currentPage,limit,sortBy);
  },
   placeholderData: (previousData) => previousData,
});


const products = data?.products ?? [];
const totalPages = data?.totalPages ?? 0;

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
        <CategorySkeleton />
      ) : isError ? (
       <p>Couldn&apos;t load products.</p>
      ) : (
       <>
       <RevealSection>
         <CategoryGrid products={products} />
       </RevealSection>
       <Pagination
      currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={handlePageChange}
    />
       </>
      )}
      
    </main>
  );
}
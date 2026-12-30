'use client'
import Hero from "../home/hero/Hero";
import CategoryControls from "./CategoryControls";
import { useState } from "react";

const CATEGORY_HERO =
  "https://res.cloudinary.com/iwrg4tym/image/upload/v1798634922/rhode-shop/promos/category-hero.jpg";

export default function CategoryLayout({ category }) {
         const [sortBy, setSortBy] = useState("featured");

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
    </main>
  );
}
import Hero from "../home/hero/Hero";
const CATEGORY_HERO =
  "https://res.cloudinary.com/iwrg4tym/image/upload/v1798634922/rhode-shop/promos/category-hero.jpg";

export default function CategoryPageLayout({ category }) {
  return (
    <main className="w-full">
      <Hero
        mediaSrc={CATEGORY_HERO}
        mediaType="image"
        mediaAlt="Rhode collection campaign"
        content={false}
        buttonLabel={null}
      />
    </main>
  );
}
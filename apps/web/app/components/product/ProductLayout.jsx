
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";

export default function ProductLayout({ product, slides }) {
  return (
    <main className="overflow-x-clip pb-6 pt-[var(--header-height,132px)] font-[Helvetica,Arial,sans-serif] text-[#67645f] lg:px-7">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,53fr)_minmax(0,47fr)] lg:gap-7">
        <ProductGallery slides={slides} />
        <ProductInfo product={product} />
      </div>
    </main>
  );
}

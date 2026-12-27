import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ShopMenuTabs from "./ShopMenuTabs";
import ShopMenuProductCard from "./ShopMenuProductCard";



// Set `image` to a path or an allowed remote URL when you have the photos.


export default function ShopMenu() {
       const products = [
  { name: "The Winter Skin Set", description: "Holiday edition gift", badge: "only at rhode", image: null },
  { name: "Peptide Presents", description: "Four mini lip ornaments", badge: "only at rhode", image: null },
  { name: "Glazing Milk", description: "Ceramide facial essence", award: "2024", image: null },
  { name: "Peptide Lip Tint", description: "The tinted lip layer", badge: "scented", image: null },
]
  return (
    <div className="hidden pb-[47px] pt-5 lg:block">

       {/* ///tabs */}
      <ShopMenuTabs/>

      <div className="relative mx-auto mt-11 max-w-[1044px] px-16">
        <ul className="grid grid-cols-4 gap-3.5">
          {products.map((p) => (
           <ShopMenuProductCard key={p.name} {...p}/>
          ))}
        </ul>

        <button
          type="button"
          aria-label="Next products"
          className="absolute right-0 top-[104px] flex size-11 items-center justify-center rounded-full bg-white"
        >
          <ChevronRight aria-hidden="true" className="size-6" strokeWidth={1.5} />
        </button>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/shop"
          className="flex h-[30px] w-[156px] items-center justify-center rounded-full border border-current text-base uppercase"
        >
          Shop rhode
        </Link>
      </div>
    </div>
  );
}
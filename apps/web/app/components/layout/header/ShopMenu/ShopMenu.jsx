import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const tabs = ["Holiday", "Skin", "Lip+Cheek", "Sets", "On the go", "Award winners"];

// Set `image` to a path or an allowed remote URL when you have the photos.
const products = [
  { name: "The Winter Skin Set", description: "Holiday edition gift", badge: "only at rhode", image: null },
  { name: "Peptide Presents", description: "Four mini lip ornaments", badge: "only at rhode", image: null },
  { name: "Glazing Milk", description: "Ceramide facial essence", award: "2024", image: null },
  { name: "Peptide Lip Tint", description: "The tinted lip layer", badge: "scented", image: null },
];

export default function ShopMenu() {
  return (
    <div className="hidden pb-[47px] pt-5 lg:block">
      <ul className="flex justify-center gap-11 text-sm font-bold uppercase tracking-wide">
        {tabs.map((tab, index) => (
          <li key={tab}>
            <button
              type="button"
              aria-pressed={index === 0}
              className={`border-b pb-2 font-bold uppercase tracking-wide ${
                index === 0 ? "border-current" : "border-transparent text-[#a9a7a2]"
              }`}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>

      <div className="relative mx-auto mt-11 max-w-[1044px] px-16">
        <ul className="grid grid-cols-4 gap-3.5">
          {products.map(({ name, description, badge, award, image }) => (
            <li key={name}>
              <Link href="/shop" className="relative flex h-[277px] flex-col rounded-md bg-white p-[21px]">
                {badge && (
                  <span className="absolute left-[21px] top-3.5 rounded-full bg-[#67645f] px-2 text-[9px] font-bold leading-[14px] text-white">
                    {badge}
                  </span>
                )}
                {award && (
                  <span className="absolute right-3.5 top-3.5 z-10 flex size-11 items-center justify-center rounded-full bg-[#d63638] text-[10px] font-bold text-white">
                    <span className="sr-only">Award winner </span>
                    {award}
                  </span>
                )}

                <div className="relative my-4 flex-1">
                  {image ? (
                    <Image src={image} alt="" fill sizes="220px" className="object-contain" />
                  ) : (
                    <div aria-hidden="true" className="mx-auto h-full w-1/2 rounded bg-[#f1f0ec]" />
                  )}
                </div>

                <h3 className="text-[13px] font-bold uppercase leading-5 tracking-wide">{name}</h3>
                <p className="text-[13px] leading-5">{description}</p>
              </Link>
            </li>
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
'use client'
import Image from "next/image";
import Link from "next/link";
import { tabs } from "./ShopMenuTabs";
import { nonClickableTabs } from "./ShopMenuTabs";

export default function MobileShopMenu({ products,setMobileMenuOpen,activeTab,
  setActiveTab }) {
  return (
    <div className="pb-[60px] pt-[5px] lg:hidden">
      <ul className="mx-4 flex gap-[34px] overflow-x-auto text-sm font-bold uppercase tracking-wide [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => {
           const isClickable = !nonClickableTabs.includes(tab);
          (
          <li key={tab} className="shrink-0" >
            <button
            onClick={()=>isClickable && setActiveTab(tab)}
              type="button"
              disabled={!isClickable}
              aria-pressed={activeTab === tab}
              className={`whitespace-nowrap border-b pb-px font-bold uppercase tracking-wide cursor-pointer ${
                activeTab === tab
                  ? "border-current"
                  : "border-transparent text-[#a9a7a2]"
              }`}
            >
              {tab}
            </button>
          </li>
        )})}
      </ul>

      <div className="mx-auto mt-[31px] max-w-[1044px] px-4">
        <ul className="flex flex-col gap-2.5">
          {products.map(({ name, tagline, badge, image }) => (
            <li key={name}>
              <Link
               onClick={()=>setMobileMenuOpen(false)}
                href="/shop"
                className="relative flex h-[84px] items-center rounded-lg bg-white"
              >
                {badge && (
                  <span className="absolute right-2 top-1.5 rounded-full bg-[#67645f] px-2 text-[10px] font-bold leading-4 text-white">
                    {badge}
                  </span>
                )}

                {/* {award && (
                  <span className="absolute right-2 top-1.5 z-10 flex size-9 items-center justify-center rounded-full bg-[#d63638] text-[10px] font-bold text-white">
                    <span className="sr-only">Award winner </span>
                    {award}
                  </span>
                )} */}

                <div className="relative mx-3 h-16 w-[76px] shrink-0">
                  {image ? (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="76px"
                      className="object-contain"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="mx-auto h-full w-1/2 rounded bg-[#f1f0ec]"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 pr-3">
                  <h3 className="text-sm font-bold uppercase leading-[21px] tracking-wide">
                    {name}
                  </h3>
                  <p className="text-sm leading-[21px]">{tagline}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
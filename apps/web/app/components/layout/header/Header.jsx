'use client'
import { useState } from "react";
import AnnouncementBar from "./AnnouncementBar";
import ShopMenu from "./ShopMenu/ShopMenu";
import MainNavigation from "./MainNavigation";

export default function Header() {
  const [shopMenuOpen,setShopMenuOpen] = useState(false)
  return (
    <header className="px-3 pt-3 font-[Helvetica,Arial,sans-serif] text-[#67645f] lg:px-7">
      <AnnouncementBar/>

      {/* The nav and mega-menu share one panel */}
      <div
      onMouseLeave={()=>setShopMenuOpen(false)}
        className={`mt-3 rounded-t-[10px] bg-[#f1f0ec] ${
          shopMenuOpen ? "" : "rounded-b-[10px]"
        }`}
      >
        <MainNavigation setShopMenuOpen={setShopMenuOpen}/>

        {shopMenuOpen && <ShopMenu />}
      </div>
    </header>
  );
}
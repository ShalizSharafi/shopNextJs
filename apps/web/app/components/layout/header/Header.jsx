'use client'
import { useState } from "react"
import AnnouncementBar from "./AnnouncementBar"
import ShopMenu from "./ShopMenu/ShopMenu"
import MainNavigation from "./MainNavigation"
import MobileNavigation from "./MobileNavigation"

export default function Header() {
  const [shopMenuOpen,setShopMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
        <MainNavigation setShopMenuOpen={setShopMenuOpen} setMobileMenuOpen={setMobileMenuOpen}/>
        <MobileNavigation isOpen={mobileMenuOpen} setMobileMenuOpen={setShopMenuOpen}/>

        {/* {shopMenuOpen && <ShopMenu />} */}
        <div
  className={`grid transition-[grid-template-rows] duration-400 ease-in-out ${
    shopMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
  }`}
>
  <div className="min-h-0 overflow-hidden">
    <ShopMenu />
  </div>
</div>
      </div>
    </header>
  );
}
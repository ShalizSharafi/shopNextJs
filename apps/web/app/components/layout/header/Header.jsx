import React from "react";
import AnnouncementBar from "./AnnouncementBar";
import MainNavigation from "./MainNavigation";
import ShopMenu from "./ShopMenu/ShopMenu";


// shopMenuOpen only controls what is rendered. Open/close logic comes later.
export default function Header({ shopMenuOpen = false }) {
  return (
    <header className="px-3 pt-3 font-[Helvetica,Arial,sans-serif] text-[#67645f] lg:px-7">
      <AnnouncementBar/>

      {/* The nav and mega-menu share one panel */}
      <div
        className={`mt-3 rounded-t-[10px] bg-[#f1f0ec] ${
          shopMenuOpen ? "" : "rounded-b-[10px]"
        }`}
      >
        {/* Equal side columns keep the logo truly centered */}
        <MainNavigation/>

        {shopMenuOpen && <ShopMenu />}
      </div>
    </header>
  );
}
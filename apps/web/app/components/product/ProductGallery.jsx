"use client"

import { useState } from "react"
import ProductSlider from "./ProductSlider";
import ProductDesktopThumbnail from "./ProductDesktopThumbnail";
import MobileProgressBar from "./MobileProgressBar";



export default function ProductGallery({ slides }) {
  const [active, setActive] = useState(0);

  return (
    // Desktop: clipped at the panel's far edge, so incoming slides pass behind the panel
    <div className="relative min-w-0 lg:sticky lg:top-4 lg:self-start lg:[clip-path:inset(0_calc(-88%_-_28px)_0_0)]">

      <ProductSlider setActive={setActive} slides={slides} active={active}/>

     <ProductDesktopThumbnail setActive={setActive} slides={slides} active={active}/>
       <MobileProgressBar slides={slides} active={active}/>
    </div>
  );
}

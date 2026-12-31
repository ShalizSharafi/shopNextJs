"use client"

import { useState } from "react"
import ProductSlider from "./ProductSlider";
import ProductDesktopThumbnail from "./ProductDesktopThumbnail";
import MobileProgressBar from "./MobileProgressBar";

export default function ProductGallery({product}) {
  const [active, setActive] = useState(0);
//   const slides = [
//   { label: "Model", tone: "#a9745c" },
//   { label: "Second model", tone: "#4a342c" },
//   { label: "Product video", tone: "#b9a99a", video: true },
//   { label: "Product", tone: "#8d8884" },
// ]

 const slides = product.images
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((image, i) => ({
      label: image.alt || `${product.name} image ${i + 1}`,
      src: image.url,
    }));

  return (
    // Desktop: clipped at the panel's far edge, so incoming slides pass behind the panel
    <div className="relative min-w-0 lg:sticky lg:top-4 lg:self-start lg:[clip-path:inset(0_calc(-88%_-_28px)_0_0)]">

      <ProductSlider setActive={setActive} slides={slides} active={active}/>

     <ProductDesktopThumbnail setActive={setActive} slides={slides} active={active}/>
       <MobileProgressBar slides={slides} active={active}/>
    </div>
  );
}

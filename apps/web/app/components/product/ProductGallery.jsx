"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

function Media({ slide, sizes }) {
  return slide.src ? (
    <Image src={slide.src} alt={slide.label} fill sizes={sizes} className="object-cover" />
  ) : (
    <span className="absolute inset-0 flex items-center justify-center text-xs text-white" style={{ background: slide.tone }}>
      {slide.label}
    </span>
  );
}

export default function ProductGallery({ slides }) {
  const [active, setActive] = useState(0);

  return (
    // Desktop: clipped at the panel's far edge, so incoming slides pass behind the panel
    <div className="relative min-w-0 lg:sticky lg:top-4 lg:self-start lg:[clip-path:inset(0_calc(-88%_-_28px)_0_0)]">
      <ul
        onScroll={(e) => {
          const el = e.currentTarget;
          const step = el.firstElementChild.offsetWidth + 6;
          if (window.innerWidth < 1024) setActive(Math.round(el.scrollLeft / step));
        }}
        style={{ "--index": active }}
        className="flex snap-x snap-mandatory gap-1.5 overflow-x-auto [scrollbar-width:none] lg:translate-x-[calc(var(--index)*(-100%_-_28px))] lg:gap-7 lg:overflow-visible lg:transition-transform lg:duration-700 lg:ease-in-out"
      >
        {slides.map((slide) => (
          <li key={slide.label} className="relative aspect-[3/4] w-[95%] shrink-0 snap-start overflow-hidden lg:aspect-[5/4] lg:w-full lg:rounded-xl">
            <Media slide={slide} sizes="(min-width: 1024px) 53vw, 95vw" />
          </li>
        ))}
      </ul>

      <div className="absolute bottom-[8%] left-[4.5%] hidden w-[7%] gap-[clamp(0.5rem,2vw,2.25rem)] lg:grid">
        {slides.map((slide, i) => (
          <button
            key={slide.label}
            type="button"
            aria-label={`Show ${slide.label}`}
            aria-pressed={active === i}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`relative aspect-[3/2] overflow-hidden rounded-xl ${active === i ? "" : "opacity-60"}`}
          >
            <Media slide={slide} sizes="70px" />
            {slide.video && <Play aria-hidden="true" className="absolute inset-0 m-auto size-4 fill-current" />}
          </button>
        ))}
      </div>

      <div aria-hidden="true" className="mx-3 mt-4 h-0.5 bg-[#cfcdc9] lg:hidden">
        <div className="h-full bg-[#67645f] transition-transform" style={{ width: `${100 / slides.length}%`, transform: `translateX(${active * 100}%)` }} />
      </div>
    </div>
  );
}

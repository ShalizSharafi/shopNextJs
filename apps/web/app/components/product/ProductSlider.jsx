import React from 'react'
import Media from './Media';

//Displays all slides horizontally.
export default function ProductSlider({slides,setActive,active}) {
  return (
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
  )
}

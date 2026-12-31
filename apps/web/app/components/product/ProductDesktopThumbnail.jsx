import React from 'react'
import Media from './Media'
import { Play } from "lucide-react"

//Change the active slide on hover, focus, or click.
export default function ProductDesktopThumbnail({slides,setActive,active}) {
  return (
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
  )
}

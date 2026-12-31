import React from 'react'

//{/* //Indicates the current slide. */}
export default function MobileProgressBar({active,slides}) {
  return (
      <div aria-hidden="true" className="mx-3 mt-4 h-0.5 bg-[#cfcdc9] lg:hidden">
        <div className="h-full bg-[#67645f] transition-transform" style={{ width: `${100 / slides.length}%`, transform: `translateX(${active * 100}%)` }} />
      </div>
  )
}

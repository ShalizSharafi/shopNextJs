import React from 'react'
import Image from 'next/image'

export default function HeroMedia({src}) {
  return (
    <div className="absolute inset-0 -z-10">
          {!src ? (
            <div className="h-full w-full bg-gradient-to-b from-[#aab6c4] to-[#5f646c]" />
          )  : (
            <Image
              src={src}
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/10" />
        </div>
  )
}

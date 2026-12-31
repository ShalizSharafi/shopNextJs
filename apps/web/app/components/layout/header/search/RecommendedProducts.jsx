import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function RecommendedProducts({recommendedProducts}) {
  return (
    <ul aria-label="Recommended products" className="mt-3.5 border-t border-[#dbdad6] lg:mt-6">
            {recommendedProducts.map(({ name, image , slug }) => (
              <li key={name}>
                <Link href={`/shop/product/${slug}`} className="flex h-[81px] items-center gap-1 lg:h-[100px] lg:gap-[38px]">
                  <span className="relative block h-[60px] w-[68px] shrink-0 lg:h-[85px] lg:w-[110px]">
                    {image ? (
                      <Image src={image} alt="" fill sizes="(min-width: 1024px) 110px, 68px" className="object-contain" />
                    ) : (
                      <span aria-hidden="true" className="mx-auto block h-full w-1/2 rounded bg-white" />
                    )}
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wide">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
  )
}

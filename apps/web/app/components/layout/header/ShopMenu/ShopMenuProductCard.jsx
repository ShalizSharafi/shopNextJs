import Image from "next/image"
import Link from "next/link"

export default function ShopMenuProductCard({name, tagline, badge, image, secondaryImage, slug}) {
  return (
    <li>
      <Link
        href={`/shop/product/${slug}`}
        className="relative group flex h-[277px] flex-col rounded-md bg-white p-[21px]"
      >
        {badge && (
          <span className="absolute left-[21px] top-3.5 rounded-full bg-[#67645f] px-2 text-[9px] font-bold leading-[14px] text-white">
            {badge}
          </span>
        )}

        {/* {award && (
          <span className="absolute right-3.5 top-3.5 z-10 flex size-11 items-center justify-center rounded-full bg-[#d63638] text-[10px] font-bold text-white">
            <span className="sr-only">Award winner </span>
            {award}
          </span>
        )} */}

        <div className="relative my-4 flex-1">
          {image && (
            <Image
              src={image}
              alt=""
              fill
              sizes="220px"
               className={`object-contain transition-opacity duration-300 ${
                secondaryImage ? "group-hover:opacity-0" : ""
              }`}
            />
          ) }

          {secondaryImage && (
            <Image 
             src={secondaryImage}
              alt=""
              fill
              sizes="220px"
              className="absolute inset-0 object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}
        </div>

        <h3 className="text-[13px] font-bold uppercase leading-5 tracking-wide">
          {name}
        </h3>
        <p className="text-[13px] leading-5">{tagline}</p>
      </Link>
    </li>
  )
}
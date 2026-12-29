import Image from "next/image"
import Link from "next/link"

export default function ShopMenuProductCard({name, tagline, badge}) {
  return (
    <li>
      <Link
        href="/shop"
        className="relative flex h-[277px] flex-col rounded-md bg-white p-[21px]"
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
          {/* {image ? (
            <Image
              src={image}
              alt=""
              fill
              sizes="220px"
              className="object-contain"
            />
          ) : ( */}
            <div
              aria-hidden="true"
              className="mx-auto h-full w-1/2 rounded bg-[#f1f0ec]"
            />
          {/* )} */}
        </div>

        <h3 className="text-[13px] font-bold uppercase leading-5 tracking-wide">
          {name}
        </h3>
        <p className="text-[13px] leading-5">{tagline}</p>
      </Link>
    </li>
  )
}
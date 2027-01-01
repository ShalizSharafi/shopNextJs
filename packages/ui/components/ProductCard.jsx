
"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "./Card"
import { useDispatch } from "react-redux";
// import { showNotification } from "@/lib/store/notificationSlice";

const imageClass =
  "object-cover transition-opacity duration-500 ease-in-out motion-reduce:transition-none";
export default function ProductCard({slug,name,tagline,badge,price,image,secondaryImage,rating,id,reviewCount,variantId,variantPrice,className = "",
}) {
  const dispatch = useDispatch();
  return (
    <Card
      className={`group relative flex aspect-[386/468] w-full min-w-0 flex-col justify-between overflow-hidden rounded-[10px] !gap-0 !bg-[#f5f5f5] !py-0 !ring-0 font-[Helvetica,Arial,sans-serif] text-[#67645f] ${className}`}
    >
      {/* Product images */}
      {image && (
        <Image
          src={image}
          alt={name || ""}
          fill
          unoptimized
          sizes="(min-width: 1024px) 33vw, 80vw"
         className={`object-contain object-center transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
  secondaryImage
    ? "group-hover:opacity-0 group-focus-within:opacity-0"
    : ""
}`}
        />
      )}

      {secondaryImage && (
        <Image
          src={secondaryImage}
          alt=""
          fill
          unoptimized
          sizes="(min-width: 1024px) 33vw, 80vw"
          className={`${imageClass} opacity-0 group-hover:opacity-100 group-focus-within:opacity-100`}
        />
      )}

      {/* Makes the card clickable */}
      <Link
        href={`/shop/product/${slug}`}
        aria-label={name}
        className="absolute inset-0 z-10 rounded-[10px]"
      />

      {/* Badge */}
      {badge && (
        <CardContent className="pointer-events-none relative flex justify-end !px-5 !pt-5 !pb-0 sm:!px-[25px] sm:!pt-[26px]">
          <span className="rounded-full bg-[#67645f] px-2 text-[10px] font-bold leading-[17px] text-white">
            {badge}
          </span>
        </CardContent>
      )}

      {/* Product information */}
      <CardContent className="pointer-events-none relative mt-auto !px-5 !pt-0 !pb-5 sm:!px-[25px] sm:!pb-[25px] transition-all duration-300 ease-in-out group-hover:-translate-y-12 group-hover:opacity-0 group-focus-within:-translate-y-12 group-focus-within:opacity-0">
        {rating != null && (
          <div className="mb-2 flex items-center gap-2 text-sm leading-none">
            <span
              role="img"
              aria-label={`Rated ${rating} out of 5`}
              className="flex"
            >
              {[0, 1, 2, 3, 4].map((index) => (
                <span key={index} className="relative block size-[13px]">
                  <Star
                    aria-hidden="true"
                    className="size-[13px] text-[#d5d4d0]"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                  <span
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{
                      width: `${Math.min(Math.max(rating - index, 0), 1) * 100}%`,
                    }}
                  >
                    <Star
                      aria-hidden="true"
                      className="size-[13px]"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  </span>
                </span>
              ))}
            </span>

            {reviewCount != null && (
              <span>
                ({reviewCount.toLocaleString("en-US")})
              </span>
            )}
          </div>
        )}

        <div className="flex items-start justify-between gap-3 text-sm font-bold leading-6 sm:text-base">
          <h3 className="min-w-0 uppercase tracking-wide">{name}</h3>
         {price != null && (
  <p className="shrink-0">
    {new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
    }).format(price / 100)}
  </p>
)}
        </div>

        {tagline && (
          <p className="text-sm leading-5 sm:text-[15px]">
            {tagline}
          </p>
        )}
      </CardContent>

      {/* Optional CTA */}
      {/* Add to Bag CTA */}

  <CardFooter className="pointer-events-none absolute inset-x-0 bottom-0 z-20 !border-0 !bg-transparent !p-0 !px-[11px] !pb-[14px]">
    <button
    onClick={() => {
  dispatch({
    type: "cart/addToCart",
    payload: {
      productId: id,
      variantId,
      name,
      price: variantPrice,
      currency: "EUR",
      image,
    },
  });

 
}}
      type="button"
      className="flex min-h-11 w-full translate-y-2 items-center justify-center rounded-full bg-white px-3 text-center text-sm uppercase opacity-0 transition-all  group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:text-base cursor-pointer pointer-events-auto hover:scale-95 duration-400 text-[#67645f] hover:bg-[#67645f] hover:text-white"
    >
      <span>Add to Bag</span>
    </button>
  </CardFooter>

    </Card>
  );
}

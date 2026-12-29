
"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "./Card";

const imageClass =
  "object-cover transition-opacity duration-500 ease-in-out motion-reduce:transition-none";

export default function ProductCard({
  href,
  category,
  badge,
  primaryImage,
  secondaryImage,
  name,
  description,
  price,
  rating,
  reviewCount,
  cta,
  className = "",
}) {
  return (
    <Card
      className={`group relative flex aspect-[386/468] w-full min-w-0 flex-col justify-between overflow-hidden rounded-[10px] !gap-0 !bg-[#f5f5f5] !py-0 !ring-0 font-[Helvetica,Arial,sans-serif] text-[#67645f] ${className}`}
    >
      {/* Product images */}
      <Image
        src={primaryImage}
        alt=""
        fill
        unoptimized
        sizes="(min-width: 1024px) 33vw, 80vw"
        className={`${imageClass} ${
          secondaryImage
            ? "group-hover:opacity-0 group-focus-within:opacity-0"
            : ""
        }`}
      />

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
        href={href}
        aria-label={name ?? category}
        className="absolute inset-0 z-10 rounded-[10px]"
      />

      {/* Category and badge */}
      <CardContent className="pointer-events-none relative flex items-start justify-between gap-2 !px-5 !pt-5 !pb-0 sm:!px-[25px] sm:!pt-[26px]">
        <p className="text-4xl font-extrabold lowercase leading-none tracking-tight sm:text-5xl">
          {category}
        </p>

        {badge && (
          <span className="mr-[-6px] mt-[9px] shrink-0 rounded-full bg-[#67645f] px-2 text-[10px] font-bold leading-[17px] text-white">
            {badge}
          </span>
        )}
      </CardContent>

      {/* Product information */}
      {name && (
        <CardContent className="pointer-events-none relative !px-5 !pt-0 !pb-5 sm:!px-[25px] sm:!pb-[25px]">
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
                  ({reviewCount.toLocaleString("en-US")}
                  <span className="sr-only"> reviews</span>)
                </span>
              )}
            </div>
          )}

          <div className="flex items-start justify-between gap-3 text-sm font-bold leading-6 sm:text-base">
            <h3 className="min-w-0 uppercase tracking-wide">{name}</h3>
            {price && <p className="shrink-0">{price}</p>}
          </div>

          {description && (
            <p className="text-sm leading-5 sm:text-[15px]">
              {description}
            </p>
          )}
        </CardContent>
      )}

      {/* Optional CTA */}
      {cta && (
        <CardFooter className="relative z-20 !border-0 !bg-transparent !p-0 !px-[11px] !pb-[14px]">
          <Link
            href={cta.href}
            className="flex min-h-11 w-full items-center justify-center rounded-full bg-white px-3 text-center text-sm uppercase sm:text-base"
          >
            <span>
              {cta.label} - <strong>{cta.price}</strong>
            </span>
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}

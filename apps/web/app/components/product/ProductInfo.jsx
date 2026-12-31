
import { Info } from "lucide-react";
import ProductRoutine from "./ProductRoutine";
import ProductVariants from "./ProductVariants";
import ProductAccordion from "./ProductAccordion";

const pill = "w-full rounded-full border border-current px-4 py-3 uppercase";

export default function ProductInfo({ product }) {
  const {
    name,
    subtitle,
    description,
    price,
    reviews,
    award,
    sizes,
    size,
    shades,
    routine,
    sections,
  } = product;

  return (
    <div className="relative z-10 min-w-0 rounded-xl bg-[#f1f0ec] px-3 py-6 lg:px-[clamp(1.25rem,2.5vw,3rem)] lg:py-8">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-[clamp(2.5rem,4.2vw,4rem)] font-black lowercase leading-none tracking-tighter">
          {name}
        </h1>

        {award && (
          <span className="flex aspect-square w-[clamp(3.5rem,6vw,5rem)] shrink-0 items-center justify-center rounded-full bg-[#e01f2d] text-center text-[10px] font-bold text-white">
            {award}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
        <h2 className="font-bold uppercase">{subtitle}</h2>

        <p className="text-sm" aria-label={`${reviews} reviews`}>
          ★★★★★ ({reviews})
        </p>
      </div>

      <p className="mt-4 text-sm leading-relaxed lg:text-[15px]">
        {description}
      </p>

      {size && (
        <p className="text-sm lg:text-[15px]">
          Size: {size}
        </p>
      )}

      <ProductVariants shades={shades} sizes={sizes} />

      <button type="button" className={`${pill} mt-5 bg-white`}>
        Buy {name} - <strong>{price}</strong>
      </button>

      <p className="mt-3 flex flex-wrap items-center gap-1 text-xs">
        or 4 interest-free payments of{" "}
        <strong>
          ${(Number(price.slice(1)) / 4).toFixed(2)}
        </strong>{" "}
        with <strong className="text-sm text-black">Afterpay</strong>

        <Info aria-hidden="true" className="size-3.5" />
      </p>

      <ProductRoutine routine={routine} />

      <ProductAccordion sections={sections} />
    </div>
  );
}

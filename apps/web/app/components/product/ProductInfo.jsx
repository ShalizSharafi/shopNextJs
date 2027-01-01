'use client'
import ProductVariants from "./ProductVariants";
import ProductAccordion from "./ProductAccordion";
import AfterPay from "./AfterPay";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addToCart } from "@/lib/store/cartSlice";
import Link from "next/link";
import { useRouter } from "next/navigation";

const pill = "w-full rounded-full border border-current px-4 py-3 uppercase";

export default function ProductInfo({ product }) {
  const router = useRouter

  const dispatch = useDispatch()
  const items = useSelector((state)=>state.bag.items)
  console.log('items:', items)
  const handleAddToBag = ()=>{
    if (!selectedVariant || !selectedPrice) return
    const selectedImage = product.images.find(
  (image) => image.variantId === selectedVariant.id
);
    dispatch(
      addToCart({
      productId: product.id,
      variantId: selectedVariant.id,
      name,
      size: selectedVariant.size,
      shadeName: selectedVariant.shadeName,
      scent: selectedVariant.scent,
      price: selectedPrice.amount,
      currency: selectedPrice.currency,
      image: selectedImage?.url,
      })
    )
  }


  const {name,description,tagline,badge,variants,details
  } = product //destructuring product obj
  const [selectedVariant, setSelectedVariant] = useState(variants[0])

  const selectedPrice = selectedVariant?.prices?.find((p)=>p.currency === 'EUR')
  console.log("Product images:", product.images);
  return (
    <div className="relative z-10 min-w-0 rounded-xl bg-[#f1f0ec] px-3 py-6 lg:px-[clamp(1.25rem,2.5vw,3rem)] lg:py-8">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-[clamp(1.75rem,4.2vw,4rem)] font-black lowercase leading-none   tracking-tighter">
          {name}
        </h1>

        {badge && ( //not every product necessarily has an badge.
          <span className="flex aspect-square w-[clamp(3.5rem,6vw,5rem)] shrink-0 items-center justify-center rounded-full bg-[#e01f2d] text-center text-[10px] font-bold text-white">
            {badge}
          </span>
        )}
      </div>

      <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:justify-between">
        <h2 className="font-bold uppercase">{tagline}</h2>

        {/* <p className="text-sm" aria-label={`${reviews} reviews`}>
          ★★★★★ ({reviews})
        </p> */}
      </div>

      <p className="mt-4 text-sm leading-relaxed lg:text-[15px]">
        {description}
      </p>

      {selectedVariant?.size && (
        <p className="text-sm lg:text-[15px]">
          Size: {selectedVariant?.size}
           {/* //The size text only appears if the product has a size value. */}
        </p>
      )}

      <ProductVariants variants={variants}   onVariantChange={setSelectedVariant} selectedVariant={selectedVariant} />

      <button
      onClick={handleAddToBag}
      type="button"
     className={`${pill} mt-5 cursor-pointer bg-white`}>
        Buy {name} - <strong> €{selectedPrice ? (selectedPrice.amount / 100).toFixed(2) : "--"}</strong>
      </button>

     {selectedPrice && <AfterPay amount={selectedPrice?.amount}/>}

      {/* <ProductRoutine routine={routine} /> */}

     {details?.length > 0 && <ProductAccordion sections={details} />}
    </div>
  );
}

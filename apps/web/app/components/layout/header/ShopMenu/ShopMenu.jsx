'use client'
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ShopMenuTabs from "./ShopMenuTabs";
import ShopMenuProductCard from "./ShopMenuProductCard";
import MobileShopMenu from "./MobileShopMenu";
import { useEffect, useRef, useState } from "react";
import { getCategoryProducts } from "@/lib/api/getCategoryProducts";
import { useQuery } from "@tanstack/react-query";

const products = [
  { name: "The Winter Skin Set", description: "Holiday edition gift", badge: "only at rhode", image: null },
  { name: "Peptide Presents", description: "Four mini lip ornaments", badge: "only at rhode", image: null },
  { name: "Glazing Milk", description: "Ceramide facial essence", award: "2024", image: null },
  { name: "Peptide Lip Tint", description: "The tinted lip layer", badge: "scented", image: null },
  { name: "Peptide Eye Prep", description: "Depuffing eye patches", image: null },
  
]


export default function ShopMenu({setMobileMenuOpen}) {
       const productsRef = useRef(null)
       const [canScrollNext,setCanScrollNext] = useState(false)
       const [activeTab, setActiveTab] = useState('Holiday')

       const handleNextProducts = ()=>{
        productsRef.current?.scrollBy({
          left: productsRef.current.clientWidth,
           behavior: "smooth",
        })
       }

       const checkScrollPosition = ()=>{
        const element = productsRef.current
        if(!element) return
        const hasMoreContent = 
        element.scrollLeft + element.clientWidth < element.scrollWidth -1
        setCanScrollNext(hasMoreContent)
       }

       //- scrollLeft: how far we've already scrolled.
      // - clientWidth: visible width of the container.
     // - scrollWidth: total width of all its content.


     useEffect(()=>{
      const element = productsRef.current
      if(!element) return
      checkScrollPosition()
      element.addEventListener('scroll',checkScrollPosition)
      const resizeObserver = new ResizeObserver(checkScrollPosition)
      resizeObserver.observe(element)
      return()=>{
        element.removeEventListener('scroll',checkScrollPosition)
        resizeObserver.disconnect()
      }
     },[])

     const categorySlug ={
       Skin: 'skin',
       'Lip+Cheek': 'lip-cheek',
       Sets: 'sets',
     }
     const {data : products =[], isError, isLoading}= useQuery({
      queryKey : ['shop-menu-products',activeTab],
      queryFn : () =>getCategoryProducts(categorySlug[activeTab]),
       enabled: Boolean(categorySlug[activeTab]),
     })
  return (

    <>
    <MobileShopMenu setMobileMenuOpen={setMobileMenuOpen} products={products}/>

    <div className="hidden pb-[47px] pt-5 lg:block">
      <ShopMenuTabs activeTab={activeTab} setActiveTab={setActiveTab}/>

      <div className="relative mx-auto mt-11 max-w-[1044px] px-16">
        <ul ref={productsRef}  id="shop-menu-products" className="flex gap-3.5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {products.map((p) => (
          <div key={p.name} className="w-[calc((100%-42px)/4)] shrink-0">
        <ShopMenuProductCard {...p} />
      </div>
          ))}
        </ul>

       {canScrollNext && (<button
          type="button"
          onClick={()=>handleNextProducts()}
          aria-label="Next products"
          className="absolute right-0 top-[104px] flex size-11 items-center justify-center rounded-full bg-white "
        >
          <ChevronRight aria-hidden="true" className="size-6" strokeWidth={1.5} />
        </button>)}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/shop"
          className="flex h-[30px] w-[156px] items-center justify-center rounded-full border border-current text-base uppercase"
        >
          Shop rhode
        </Link>
      </div>
    </div>
    </>
  )
}
'use client'
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ShopMenuTabs from "./ShopMenuTabs";
import ShopMenuProductCard from "./ShopMenuProductCard";
import MobileShopMenu from "./MobileShopMenu";
import { useEffect, useRef, useState } from "react";
import { getCategoryProducts } from "@/lib/api/getCategoryProducts";
import { useQuery } from "@tanstack/react-query";
import { getCollectionProducts } from "@/lib/api/getCollectionProducts";


export default function ShopMenu({setMobileMenuOpen}) {
       const productsRef = useRef(null)
       const [canScrollNext,setCanScrollNext] = useState(false)
       const [activeTab, setActiveTab] = useState('Skin')
       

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
     const {data : products =[]}= useQuery({
      queryKey : ['shop-menu-products',activeTab],
      queryFn : () =>getCategoryProducts(categorySlug[activeTab]),
       enabled: Boolean(categorySlug[activeTab]),
     })

     const {data : collections = []} = useQuery({
      queryKey:['shop-menu-collections'],
      queryFn: getCollectionProducts,
     })//collections is just a name you could name it babana, you name the data whatever you want but you decide what you want to assign to that data in the usequery({}) itself. 

     const awardCollection = collections.find((val)=>val.slug === 'award-winners')

     const awardProducts = awardCollection?.products?.slice(0,5) ?? []

     const displayedProducts = activeTab === 'Award winners' ?  awardProducts : products.slice(0,5)

  return (

    <>
    <MobileShopMenu setMobileMenuOpen={setMobileMenuOpen} products={displayedProducts}  activeTab={activeTab}
  setActiveTab={setActiveTab}/>

    <div className="hidden pb-[47px] pt-5 lg:block">
      <ShopMenuTabs activeTab={activeTab} setActiveTab={setActiveTab}/>

      <div className="relative mx-auto mt-11 max-w-[1044px] px-16">
        <ul ref={productsRef}  id="shop-menu-products" className="flex gap-3.5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {displayedProducts.map((p) => (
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
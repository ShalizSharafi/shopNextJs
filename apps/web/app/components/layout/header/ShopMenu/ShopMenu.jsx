'use client'
import { ChevronRight } from "lucide-react";
import ShopMenuTabs from "./ShopMenuTabs";
import ShopMenuProductCard from "./ShopMenuProductCard";
import MobileShopMenu from "./MobileShopMenu";
import { useEffect, useRef, useState } from "react";
import { getCategoryProducts } from "@/lib/api/getCategoryProducts";
import { useQuery } from "@tanstack/react-query";
import { getCollectionProducts } from "@/lib/api/getCollectionProducts";
import { categorySlug } from "./ShopMenuTabs";
import Button from "@rhode-shop/ui/components/Button";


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

    
     const {data : productsData }= useQuery({
      queryKey : ['shop-menu-products',activeTab],
      queryFn : () =>getCategoryProducts(categorySlug[activeTab]),
       enabled: Boolean(categorySlug[activeTab]) && activeTab !== "Award winners",
     })
     const products = productsData?.products ?? [];

     const { data: awardCollectionData } = useQuery({
  queryKey: ["shop-menu-award-winners"],
  queryFn: () => getCollectionProducts("award-winners", 1, 9),
   enabled: activeTab === "Award winners",
});//collections is just a name you could name it babana, you name the data whatever you want but you decide what you want to assign to that data in the usequery({}) itself. 

    //  const awardProducts = awardCollection?.products?.slice(0,5) ?? []
    const awardProducts = awardCollectionData?.products?.slice(0, 5) ?? [];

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
  <Button
    href={`/shop/category/${categorySlug[activeTab] ?? "award-winners"}`}
    label={`shop ${activeTab}`}
  />
      </div>
    </div>
    </>
  )
}
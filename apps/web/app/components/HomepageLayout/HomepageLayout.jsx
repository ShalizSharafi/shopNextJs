'use client'
import React from 'react'
import Hero from '../home/hero/Hero'
import ProductCarousel from '@rhode-shop/ui/components/ProductCarousel'
import { useQuery } from '@tanstack/react-query'
import { getProducts } from '@/lib/api/getProducts'
import { mapToCard } from '@/lib/utils/mapToCard'
import PromoFeatures from '../home/PromoFeatures/PromoFeatures'

export default function HomepageLayout({label}) {
       const {data:products=[],isError, isLoading,error} = useQuery({
              queryKey : ['carousel-products'],
              queryFn: getProducts
       })
      
  return (
    <section className=' flex flex-wrap gap-8 w-full *:w-full'>
    <Hero/>
    {isLoading && <p>Loading products...</p>}
    {isError && <p>{error.message}</p>}
    { !isLoading && !isError &&<ProductCarousel products={products.map((p)=>mapToCard(p,'products'))} label={label}/>}
      <PromoFeatures/>
    </section>
  )
}


// 1. .map() loops through the API products.
// 2. mapToCard() transforms each product.
// 3. ProductCarousel receives an array with the exact props ProductCard expects.
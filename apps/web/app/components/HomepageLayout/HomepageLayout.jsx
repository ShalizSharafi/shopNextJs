'use client'
import React from 'react'
import Hero from '../home/hero/Hero'
import ProductCarousel from '@rhode-shop/ui/components/ProductCarousel'
import { useQuery } from '@tanstack/react-query'
import { getProducts } from '@/lib/api/getProducts'

export default function HomepageLayout({label}) {
       const {data:products=[],isError, isLoading} = useQuery({
              queryKey : ['carousel-products'],
              queryFn: getProducts
       })
      
  return (
    <>
    <Hero/>
    <ProductCarousel products={products} label={label}/>
    </>
  )
}

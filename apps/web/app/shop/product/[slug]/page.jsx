import ProductLayout from "@/app/components/product/ProductLayout";
import { connection } from "next/server";
import { Suspense } from "react";

export  async function ProductPage({ params }) {
  await connection()
  const { slug } = await params;

  return (
   <ProductLayout slug={slug}/>
  )
}


export default function page({params}) {
  return (
    <Suspense fallback={null}>
      <ProductPage params={params}/>
    </Suspense>
  )
}









import CategoryLayout from "@/app/components/category/CategoryLayout";
import { connection } from "next/server";
import { Suspense } from "react";


export async function CategoryPage({ params }) {
       await connection()
  const { category } = await params;

  return (
    <CategoryLayout category={category} />
  );
}


export default function page({params}) {
  return (
    <Suspense fallback={null}>
       <CategoryPage params={params}/>
    </Suspense>
  )
}


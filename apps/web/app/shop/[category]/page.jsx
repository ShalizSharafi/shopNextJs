import { connection } from "next/server";
import { Suspense } from "react";


export async function CategoryPage({ params }) {
       await connection()
  const { category } = await params;

  return (
    <main className="w-full mt-(--header-height,132px) px-3 lg:px-7 ">
      <h1>{category}</h1>
    </main>
  );
}


export default function page({params}) {
  return (
    <Suspense>
       <CategoryPage params={params}/>
    </Suspense>
  )
}


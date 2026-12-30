export default async function CategoryPage({ params }) {
  const { category } = await params;

  return (
    <main className="w-full mt-(--header-height,132px) px-3 lg:px-7 ">
      <h1>{category}</h1>
    </main>
  );
}
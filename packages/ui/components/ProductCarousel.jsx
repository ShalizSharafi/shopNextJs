
"use client";

import { useEffect, useRef, useState } from "react"
import { ChevronRight } from "lucide-react"
import ProductCard from "./ProductCard"

export default function ProductCarousel({ products = [], label }) {
  const listRef = useRef(null)
  const [hasOverflow, setHasOverflow] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const observer = new ResizeObserver(() => {
      setHasOverflow(list.scrollWidth - list.clientWidth > 1);
    });

    observer.observe(list);

    return () => observer.disconnect();
  }, [products]);

  function showNext() {
    const list = listRef.current;
    if (!list || list.children.length < 2) return;

    const [first, second] = list.children;

    const atEnd =
      list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;

    if (atEnd) {
      list.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      list.scrollBy({
        left: second.offsetLeft - first.offsetLeft,
        behavior: "smooth",
      });
    }
  }

  return (
    <section
      aria-label={label}
      className="relative isolate w-full min-w-0"
    >
      <ul
        ref={listRef}
        className="flex  snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto overscroll-x-contain px-3 [scrollbar-width:none] motion-safe:scroll-smooth sm:gap-9 lg:scroll-px-7 lg:px-7 [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <li
            key={product.id}
            className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-36px)/2)] lg:w-[calc((100%-72px)/3)]"
          >
            <ProductCard {...product} />
          </li>
        ))}
      </ul>

      {hasOverflow && (
        <button
          type="button"
          onClick={showNext}
          aria-label="Next products"
          className="absolute right-[39px] top-1/2 z-30 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#67645f] shadow-sm sm:flex"
        >
          <ChevronRight
            aria-hidden="true"
            className="size-6"
            strokeWidth={1.5}
          />
        </button>
      )}
    </section>
  );
}

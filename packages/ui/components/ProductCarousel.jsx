"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import ProductCard from "./ ProductCard";

export default function ProductCarousel({ products, label }) {
  const listRef = useRef(null);
  const [hasOverflow, setHasOverflow] = useState(false);

  // Only show the arrow when there is something to scroll to.
  useEffect(() => {
    const list = listRef.current;
    const observer = new ResizeObserver(() => {
      setHasOverflow(list.scrollWidth - list.clientWidth > 1);
    });

    observer.observe(list);
    return () => observer.disconnect();
  }, [products]);

  function showNext() {
    const list = listRef.current;
    const [first, second] = list.children;
    if (!second) return;

    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;

    if (atEnd) {
      list.scrollTo({ left: 0 });
    } else {
      // Distance between two cards = one card width + the gap
      list.scrollBy({ left: second.offsetLeft - first.offsetLeft });
    }
  }

  return (
    <section aria-label={collection.title} className="relative isolate w-full min-w-0">
      <ul
        ref={listRef}
        className="flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto overscroll-x-contain px-3 [scrollbar-width:none] motion-safe:scroll-smooth sm:gap-9 lg:scroll-px-7 lg:px-7 [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <li
            key={product.id}
            className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-36px)/2)] lg:w-[calc((100%-72px)/3)]"
          >
            {/* Lets the card fill its slot on screens wider than the screenshot */}
            <ProductCard {...product} className="!max-w-none" />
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
          <ChevronRight aria-hidden="true" className="size-6" strokeWidth={1.5} />
        </button>
      )}
    </section>
  );
}
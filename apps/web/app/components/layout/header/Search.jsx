"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useQuery } from '@tanstack/react-query'
import { searchProducts } from "@/lib/api/searchProducts";
import useDebounce from "@/hooks/useDebounce";

// Placeholder data until /api/search is connected.
const suggestions = [
  "peptide present",
  "the winter skin set",
  "the refresh set",
  "glazing milk",
  "peptide lip boost",
  "peptide eye prep",
  "spotwear",
  "snap-on lip case",
  "contact us",
  "faq",
];

const recommendedProducts = [
  { name: "Pineapple Refresh", image: null },
  { name: "The Edits", image: null },
  { name: "Peptide Eye Prep Rhode Logo", image: null },
  { name: "Caffeine Reset", image: null },
];

const TRANSITION_MS = 300;

export default function Search({ onClose }) {

      
  const dialogRef = useRef(null);
  const closeTimer = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm)

  const {data: searchResults= [],isLoading,isError} = useQuery({
       queryKey: ['products', debouncedSearchTerm],
       queryFn : () => searchProducts(debouncedSearchTerm),
       enabled : debouncedSearchTerm.trim().length > 0, //prevents the request from running while the input is empty
  })

  // A modal <dialog> traps focus and makes the rest of the page inert.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Start off-screen, then slide in on the next frame.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      dialogRef.current.getBoundingClientRect();
      setIsVisible(true);
    });

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(closeTimer.current);
    };
  }, []);

  // Let the slide-out finish before the parent removes the component.
  function handleClose() {
    setIsVisible(false);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(onClose, TRANSITION_MS);
  }

   

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="search-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      // Some browsers force-close on a repeated Escape press.
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 font-[Helvetica,Arial,sans-serif] text-[#67645f] backdrop:bg-transparent"
    >
      <div
        aria-hidden="true"
        onClick={handleClose}
        className={`absolute inset-0 bg-white transition-opacity duration-300 lg:bg-black/75 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`absolute inset-4 flex flex-col overflow-hidden rounded-xl bg-[#f1f0ec] transition-transform duration-300 ease-out lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[47.25vw] lg:rounded-none ${
          isVisible ? "translate-x-0" : "translate-x-[calc(100%+1rem)]"
        }`}
      >
        <div className="relative flex h-[53px] shrink-0 items-center justify-center lg:h-[60px]">
          <h2 id="search-title" className="text-base font-bold lg:text-[19px]">
            search
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close search"
            className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center lg:right-[9px]"
          >
            <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-4 lg:px-8">
          <input
            value={searchTerm}
              onChange={(event)=>setSearchTerm(event.target.value)}
            type="search"
            aria-label="Search products"
            placeholder="Type here"
            autoComplete="off"
            className="h-[51px] w-full rounded-[10px] bg-white px-3 text-base placeholder:text-[#bdbcb9] lg:h-[53px] lg:text-[19px]"
          />

        { !searchTerm.trim() &&( <section
            aria-labelledby="suggestions-title"
            className="mt-[19px] text-base leading-[25.6px] lg:mt-[18px] lg:text-[19px] lg:leading-[29.5px]"
          >
            <h3 id="suggestions-title" className="font-bold">
              suggestions:
            </h3>
            <ul>
              {suggestions.map((suggestion) => (
                <li key={suggestion}>
                  <button type="button" className="underline-offset-4 hover:underline">
                    {suggestion}
                  </button>
                </li>
              ))}
            </ul>
          </section>)}

              {debouncedSearchTerm.trim() && (
  <section className="mt-4">
    <h3 className="font-bold">search results:</h3>

    {isLoading && <p>Searching...</p>}

    {isError && <p>Something went wrong. Please try again.</p>}

    {!isLoading && !isError && searchResults.length === 0 && (
      <p>No products found.</p>
    )}

    {searchResults.map((product) => (
      <Link
        key={product.id}
        href={`/products/${product.slug}`}
        className="block py-2 underline-offset-4 hover:underline"
      >
        {product.name}
      </Link>
    ))}
  </section>
)}

          <ul aria-label="Recommended products" className="mt-3.5 border-t border-[#dbdad6] lg:mt-6">
            {recommendedProducts.map(({ name, image }) => (
              <li key={name}>
                <Link href="/shop" className="flex h-[81px] items-center gap-1 lg:h-[100px] lg:gap-[38px]">
                  <span className="relative block h-[60px] w-[68px] shrink-0 lg:h-[85px] lg:w-[110px]">
                    {image ? (
                      <Image src={image} alt="" fill sizes="(min-width: 1024px) 110px, 68px" className="object-contain" />
                    ) : (
                      <span aria-hidden="true" className="mx-auto block h-full w-1/2 rounded bg-white" />
                    )}
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wide">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  );
}
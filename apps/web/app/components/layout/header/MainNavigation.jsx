'use client'
import React from 'react'
import { Menu, Search, ShoppingBag } from "lucide-react";
import Link from 'next/link';
import { useSelector } from 'react-redux';

const navLinks = [
  { label: "Shop", href: "/" },
  { label: "About" },
  { label: "Features" },
];

const linkClass = "underline-offset-4";
const iconClass = "flex size-8 items-center justify-center";

export default function MainNavigation({setShopMenuOpen,setMobileMenuOpen,setSearchOpen,setBagOpen,}) {
  const items = useSelector((state) => state.bag.items);

const totalItems = items.reduce(
  (total, item) => total + item.quantity,
  0
);
  return (
    <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-2 text-sm font-bold uppercase tracking-wide lg:px-7">
          <div>
            {/* /////hamburger button */}

            <button 
            onClick={()=>{
              setMobileMenuOpen((isOpen)=> !isOpen)
              setShopMenuOpen(false)
            }}
            type="button" aria-label="Open menu" className={`${iconClass} lg:hidden`}>
              <Menu aria-hidden="true" className="size-5 cursor-pointer" />
            </button>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex gap-11">
                {navLinks.map(({ label, href }) => (
                  <li key={label}>
                   { label === 'Shop' ? (<Link href={href}
                     className={linkClass}
                     onMouseEnter={()=>{
                      if(label === 'Shop'){
                        setShopMenuOpen(true)
                      }
                     }}
                     >
                      {label}
                    </Link>):(
                       <span className={linkClass}>{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Link
            href="/"
            aria-label="rhode home"
            className="text-[34px] font-bold lowercase leading-none tracking-[-0.05em] lg:text-[46px]"
          >
            rhode
          </Link>

          {/* Mobile: icons */}
          <div className="flex justify-end lg:hidden">
            <button  onClick={()=>setSearchOpen(true)}
            type="button" aria-label="Search" className={iconClass}>
              <Search aria-hidden="true" className="size-5" />
            </button>
            {/* <Link href="/account" aria-label="Account" className={iconClass}>
              <User aria-hidden="true" className="size-5" />
            </Link> */}
          <button
  type="button"
  onClick={() => setBagOpen(true)}
  aria-label={`Shopping bag, ${totalItems} items`}
  className={`${iconClass} relative`}
>
  <ShoppingBag aria-hidden="true" className="size-5" />

  {totalItems > 0 && (
    <span className="absolute right-0.5 top-0 flex size-4 items-center justify-center rounded-full bg-[#67645f] text-[9px] font-bold leading-none text-white">
      {totalItems}
    </span>
  )}
</button>
          </div>

          {/* Desktop: text, as in the screenshot */}
          <ul className="hidden  items-center justify-end gap-11 lg:flex">
            <li>
              <button 
              onClick={()=>setSearchOpen(true)}
              type="button" className={`font-bold cursor-pointer uppercase tracking-wide ${linkClass}`}>
                Search
              </button>
            </li>
            <li>
                <span className={`${linkClass} cursor-not-allowed`}>Account</span>
            </li>
            <li>
             
  <button
    type="button"
    onClick={() => setBagOpen(true)}
    aria-label={`Shopping bag, ${totalItems} items`}
    className={`${iconClass} relative`}
  >
    <ShoppingBag aria-hidden="true" className="size-5" />

    {totalItems > 0 && (
      <span className="absolute right-0.5 top-0 flex size-4 items-center justify-center rounded-full bg-[#67645f] text-[9px] font-bold leading-none text-white">
        {totalItems}
      </span>
    )}
  </button>
</li>
           
          </ul>
        </div>
  )
}

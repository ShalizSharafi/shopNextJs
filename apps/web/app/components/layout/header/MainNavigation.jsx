'use client'
import React from 'react'
import { Menu, Search, ShoppingBag } from "lucide-react";
import Link from 'next/link';

const navLinks = [
  { label: "Shop", href: "/" },
  { label: "About" },
  { label: "Features" },
];

const linkClass = "underline-offset-4";
const iconClass = "flex size-8 items-center justify-center";

export default function MainNavigation({setShopMenuOpen,setMobileMenuOpen,setSearchOpen}) {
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
            <Link href="/cart" aria-label="Cart, 0 items" className={iconClass}>
              <ShoppingBag aria-hidden="true" className="size-5" />
            </Link>
          </div>

          {/* Desktop: text, as in the screenshot */}
          <ul className="hidden justify-end gap-11 lg:flex">
            <li>
              <button 
              onClick={()=>setSearchOpen(true)}
              type="button" className={`font-bold cursor-pointer uppercase tracking-wide ${linkClass}`}>
                Search
              </button>
            </li>
            <li>
                <span className={linkClass}>Account</span>
            </li>
            <li>
              <Link href="/cart" className={linkClass}>
                Cart (0)
              </Link>
            </li>
          </ul>
        </div>
  )
}

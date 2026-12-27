import Link from "next/link";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import ShopMenu from "./shop-menu";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Futures", href: "/futures" },
];

const linkClass = "underline-offset-4 hover:underline";
const iconClass = "flex size-8 items-center justify-center";

// shopMenuOpen only controls what is rendered. Open/close logic comes later.
export default function Header({ shopMenuOpen = false }) {
  return (
    <header className="px-3 pt-3 font-[Helvetica,Arial,sans-serif] text-[#67645f] lg:px-7">
      <p className="flex min-h-9 items-center justify-center rounded-[10px] bg-[#f1f0ec] px-4 text-center text-[11px] font-bold uppercase tracking-[0.01em]">
        Free EU shipping on orders over €70
      </p>

      {/* The nav and mega-menu share one panel */}
      <div
        className={`mt-3 rounded-t-[10px] bg-[#f1f0ec] ${
          shopMenuOpen ? "" : "rounded-b-[10px]"
        }`}
      >
        {/* Equal side columns keep the logo truly centered */}
        <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-2 text-sm font-bold uppercase tracking-wide lg:px-7">
          <div>
            <button type="button" aria-label="Open menu" className={`${iconClass} lg:hidden`}>
              <Menu aria-hidden="true" className="size-5" />
            </button>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex gap-11">
                {navLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className={linkClass}>
                      {label}
                    </Link>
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
            <button type="button" aria-label="Search" className={iconClass}>
              <Search aria-hidden="true" className="size-5" />
            </button>
            <Link href="/account" aria-label="Account" className={iconClass}>
              <User aria-hidden="true" className="size-5" />
            </Link>
            <Link href="/cart" aria-label="Cart, 0 items" className={iconClass}>
              <ShoppingBag aria-hidden="true" className="size-5" />
            </Link>
          </div>

          {/* Desktop: text, as in the screenshot */}
          <ul className="hidden justify-end gap-11 lg:flex">
            <li>
              <button type="button" className={`font-bold uppercase tracking-wide ${linkClass}`}>
                Search
              </button>
            </li>
            <li>
              <Link href="/account" className={linkClass}>
                Account
              </Link>
            </li>
            <li>
              <Link href="/cart" className={linkClass}>
                Cart (0)
              </Link>
            </li>
          </ul>
        </div>

        {shopMenuOpen && <ShopMenu />}
      </div>
    </header>
  );
}
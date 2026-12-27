// import Link from 'next/link'

// const mobileLinks = [
//   { label: 'Shop', href: '/shop' },
//   { label: 'About', href: '/about' },
//   { label: 'Futures', href: '/futures' },
// ]

// export default function MobileNavigation({ isOpen, setMobileMenuOpen }) {

//   return (
//      <div
//       className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
//         isOpen ? 'max-h-96' : 'max-h-0'
//       }`}
//     >
//       <nav aria-label="Mobile" className="bg-[#f1f0ec] px-5 pb-6 lg:hidden">
//         <ul className="flex flex-col gap-5 text-sm font-bold uppercase tracking-wide">
//           {mobileLinks.map(({ label, href }) => (
//             <li key={label}>
//               <Link href={href} className="block" onClick={()=>setMobileMenuOpen(false)}>
//                 {label}
//               </Link>
//             </li>
//           ))}
//         </ul> 
//       </nav>
//     </div>
//   )
// }
import ShopMenu from "./ShopMenu/ShopMenu";
export default function MobileNavigation({ isOpen }) {
  return (
    <div
      className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
        isOpen ? "max-h-[1000px]" : "max-h-0"
      }`}
    >
      <div className="bg-[#f1f0ec] lg:hidden">
        <ShopMenu />
      </div>
    </div>
  );
}

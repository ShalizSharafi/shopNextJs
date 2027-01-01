'use client'
import { useState } from "react"
import { motion, useScroll, useMotionValueEvent } from "motion/react"
import AnnouncementBar from "./AnnouncementBar"
import ShopMenu from "./ShopMenu/ShopMenu"
import MainNavigation from "./MainNavigation"
import Search from "./search/Search"
import BagLayout from "../../bag/BagLayout"

export default function Header() {
  const [isHidden,setIsHidden] = useState(false)
  const [searchOpen,setSearchOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false);

  const {scrollY} = useScroll()
  useMotionValueEvent(scrollY, 'change',(lastest)=>{
    //useMotionValueEvent runs when the scroll value changes.
    const previous = scrollY.getPrevious()
     

    if(lastest < 60){
      setIsHidden(false) //latest is the current vertical scroll position in pixels.
    }else if(lastest > previous){
      setIsHidden(true)
       //- latest: current scroll position.
      // - previous: previous scroll position.
    }else{
      setIsHidden(false)
    }
  })
  const [shopMenuOpen,setShopMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  return (
    <>
     
    <motion.header
     animate={{ y: isHidden ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      style={{ "--nav-top": "calc(24px + var(--announcement-height))" }}
    className="fixed inset-x-0 top-0 z-50 px-3 pt-3 font-[Helvetica,Arial,sans-serif] text-[#67645f] lg:px-7 ">
      <AnnouncementBar/>

      {/* The nav and mega-menu share one panel */}
      <div
      onMouseLeave={()=>setShopMenuOpen(false)}
        className={`mt-3 rounded-t-[10px] bg-[#f1f0ec] ${
          shopMenuOpen ? "" : "rounded-b-[10px]"
        }`}
      >
        <MainNavigation setShopMenuOpen={setShopMenuOpen} setMobileMenuOpen={setMobileMenuOpen} setSearchOpen={setSearchOpen} setBagOpen={setBagOpen}/>
      

        {/* {shopMenuOpen && <ShopMenu />} */}
        <div
  className={`grid transition-[grid-template-rows] duration-400 ease-in-out ${
    shopMenuOpen || mobileMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
  }`}
>
  <div className="min-h-0 overflow-hidden">
    <ShopMenu setMobileMenuOpen={setMobileMenuOpen} />
  </div>
</div>
      </div>
    </motion.header>
    {searchOpen  && (
      <Search onClose={()=>setSearchOpen(false)}/>
    )}
    {bagOpen && (
  <BagLayout onClose={() => setBagOpen(false)} />
)}
    </>
  );
}
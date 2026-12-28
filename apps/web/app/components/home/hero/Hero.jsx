import Link from "next/link";
import HeroMedia from "./HeroMedia"
import HeroContent from "./HeroContent"
// import Button from '@rhode-shop/ui/components/Button'
import Button from "@rhode-shop/ui/components/Button";

const HERO_MEDIA = { type: "image", src: "" }

export default function Hero() {
  const { src} = HERO_MEDIA 

  return (
    <section
      aria-labelledby="hero-title"
      className="px-3 pt-[var(--header-height,132px)] lg:px-7"
    >
      <div className="relative isolate flex aspect-square w-full flex-col items-start justify-end overflow-hidden rounded-b-xl px-3 pb-3 text-white lg:aspect-auto lg:h-[calc(100svh-var(--header-height,132px))] lg:min-h-[480px] lg:rounded-b-[10px] lg:px-7 lg:pb-7">

        <HeroMedia src={src}/>

       <HeroContent/>
       <Button/>

        <Link
          href="/shop"
          className="mt-1.5 flex h-[31px] w-[185px] items-center justify-center rounded-full border  border-white font-[Helvetica,Arial,sans-serif] text-base uppercase transition-colors hover:bg-white hover:text-[#85827d] focus-visible:bg-white focus-visible:text-[#85827d] lg:mt-[22px] lg:h-[30px] lg:w-[179px]"
        >
        </Link>

        
      </div>
    </section>
  );
}
// Cozy + glazed
import HeroMedia from "./HeroMedia"
import HeroContent from "./HeroContent"
import Button from "@rhode-shop/ui/components/Button";

const HERO_MEDIA = {
  type: "image",
  src: null,
}

export default function Hero() {
  const { src} = HERO_MEDIA 

  return (
    <section
      aria-labelledby="hero-title"
      className="px-3 pt-[var(--header-height,132px)] lg:px-7"
    >
      <div className="relative isolate flex aspect-square w-full flex-col items-start justify-end overflow-hidden rounded-b-xl px-3 pb-3 text-white lg:aspect-auto lg:h-[calc(100svh-var(--header-height,132px))] lg:min-h-[480px] lg:rounded-b-[10px] lg:px-7 lg:pb-7">

        <HeroMedia src={`https://res.cloudinary.com/iwrg4tym/video/upload/v1798624749/rhode-shop/hero/homepage-hero.mp4`}/>
       <HeroContent/>
       
       <Button borderBg='border-white' focusBg='focus-visible:bg-white' hoverBg='hover:bg-white' focusText='focus-visible:text-[#85827d]' hoverText='hover:text-[#85827d]' label='Cozy + glazed' href={'/'}/>
      </div>
    </section>
  );
}
// Cozy + glazed
import Link from "next/link"
import PromoImage from "./PromoImage"
import PromoContent from "./PromoContent";
////this component is only here for home page, other components weill not use it 

export default function PromoFeatures() {
  return (
    <section
      aria-label="Featured collections"
      className="grid gap-5 px-3  font-[Helvetica,Arial,sans-serif] text-[#67645f] lg:gap-8 lg:px-7 "
    >
      {/* Glazed Faves */}
      <article className="grid overflow-hidden rounded-xl *:col-start-1 *:row-start-1">
        <PromoImage
          src={`https://res.cloudinary.com/iwrg4tym/image/upload/v1798623970/rhode-shop/promos/glazed-faves.jpg`}
          alt="Glazed Faves collection"
          aspectRatio="aspect-[79/123] sm:aspect-[4/3] lg:aspect-[212/100]"
          sizes="100vw"
          background="bg-[#e9e6e2]"
        />

        {/* Soft veil keeps the text readable over the image */}
        <div aria-hidden="true" className="relative bg-black/25" />

       
          <PromoContent title='glazed faves' description='Five efficacious skincare staples for instant glow and lasting hydration. Take the mini sizes on your travels or try them out as your intro to the rhode routine.' href={`/shop/product/the-winter-skin-set`} linkLabel='Winter skin set' className={`relative flex flex-col items-center self-center px-8 py-8 text-center [&_h2]:text-white/70 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:lowercase [&_h2]:leading-8 [&_p]:mt-6 [&_p]:max-w-[390px] [&_p]:text-white/70 [&_p]:leading-[21px] [&_a]:mt-7 [&_a]:rounded-full [&_a]:border [&_a]:border-current [&_a]:px-[30px] [&_a]:py-1 [&_a]:text-white/70 [&_a]:uppercase [&_a]:leading-5`}/>
      </article>

      {/* Tinted Tidings */}
      <article className="grid overflow-hidden rounded-xl bg-[#f1f0ec] md:grid-cols-2">
        <PromoImage
          src={`https://res.cloudinary.com/iwrg4tym/image/upload/v1798623972/rhode-shop/promos/tinted-tidings.jpg`}
          alt="Tinted Tidings collection"
          aspectRatio="aspect-[79/83] md:aspect-[90/98]"
          sizes="(min-width: 768px) 50vw, 100vw"
          background="bg-[#fafafa]"
        />

       
          <PromoContent title='tinted tidings' description=' Tiny versions of your most-loved lips to slip in your purse for little touch-ups. Our
            signature formula melts on for sheer-but-buildable color and yummy, decadent scent.' href='/shop/product/the-lip-boost-set' linkLabel='Peptide presents' className={`[&_p]:mt-4 md:[&_p]:w-2/3 *:w-full [&_h2]:self-start md:[&_h2]:self-auto [&_h2]:text-start md:[&_h2]:text-center [&_p]:text-start md:[&_p]:text-center [&_p]:text-base relative flex flex-col items-center self-center px-8 py-8 text-center [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:lowercase [&_h2]:leading-8  [&_p]:leading-[21px] [&_a]:mt-7 [&_a]:rounded-full [&_a]:border [&_a]:border-current  [&_a]:py-1 [&_a]:text-base [&_a]:self-start md:[&_a]:self-auto [&_a]:w-fit [&_a]:uppercase [&_a]:leading-5`}/>
      </article>
    </section>
  );
}
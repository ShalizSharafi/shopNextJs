import Link from "next/link";

export default function PromoFeatures() {
  return (
    <section
      aria-label="Featured collections"
      className="grid gap-5 px-3 py-5 font-[Helvetica,Arial,sans-serif] text-[#67645f] lg:gap-8 lg:px-7 lg:py-8"
    >
      {/* Glazed Faves: image and text share one grid cell */}
      <article className="grid overflow-hidden rounded-xl *:col-start-1 *:row-start-1">
        {/*
          Image placeholder. To add the photo, import Image from "next/image"
          and put this inside the div:
          <Image src="..." alt="..." fill sizes="100vw" className="object-cover" />
        */}
        <div className="relative aspect-[79/123] w-full bg-[#e9e6e2] sm:aspect-[4/3] lg:aspect-[212/100]" />

        {/* Soft veil keeps the grey text readable over a photo */}
        <div aria-hidden="true" className="relative bg-white/15" />

        <div className="relative flex flex-col items-center self-center px-8 py-8 text-center">
          <h2 className="text-2xl font-bold lowercase leading-8">glazed faves</h2>
          <p className="mt-6 max-w-[390px] text-base leading-[21px] lg:max-w-[660px] lg:leading-[25px]">
            Five efficacious skincare staples for instant glow and lasting hydration.{" "}
            <br className="hidden lg:block" />
            Take the mini sizes on your travels or try them out as your intro to the rhode routine.
          </p>
          <Link
            href="/shop"
            className="mt-7 rounded-full border border-current px-[30px] py-1 text-base uppercase leading-5 lg:mt-8 lg:py-1.5"
          >
            Winter skin set
          </Link>
        </div>
      </article>

      {/* Tinted Tidings: stacked on mobile, two columns from md */}
      <article className="grid overflow-hidden rounded-xl bg-[#f1f0ec] md:grid-cols-2">
        {/*
          Image placeholder. Add inside the div:
          <Image src="..." alt="..." fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        */}
        <div className="relative aspect-[79/83] w-full bg-[#fafafa] md:aspect-[90/98]" />

        <div className="flex flex-col items-start justify-center px-4 pb-7 pt-4 md:p-10">
          <h2 className="text-[28px] font-bold lowercase leading-[34px] lg:text-[38px] lg:leading-[46px]">
            tinted tidings
          </h2>
          <p className="mt-4 text-base leading-[21px] md:max-w-[440px] lg:mt-6 lg:leading-6">
            Tiny versions of your most-loved lips to slip in your purse for little touch-ups. Our
            signature formula melts on for sheer-but-buildable color and yummy, decadent scent.
          </p>
          <Link
            href="/shop"
            className="mt-7 rounded-full border border-current px-[30px] py-1 text-base uppercase leading-5 lg:mt-6 lg:py-1.5"
          >
            Peptide presents
          </Link>
        </div>
      </article>
    </section>
  );
}
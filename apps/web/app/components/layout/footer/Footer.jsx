import Link from "next/link";
import { Camera, ChevronDown, Music2, Pin, Play } from "lucide-react";

const navigate = [
  ["Shop", "/shop"],
  ["About", "/about"],
  ["Futures", "/futures"],
  ["Search", "/search"],
  ["Account", "/account"],
];

// Generic icons: swap the hrefs for your real profile URLs.
const social = [
  ["Instagram", "https://www.instagram.com/", Camera],
  ["Youtube", "https://www.youtube.com/", Play],
  ["TikTok", "https://www.tiktok.com/", Music2],
  ["Pinterest", "https://www.pinterest.com/", Pin],
];

const official = [
  ["Privacy"],
  ["Terms"],
  ["Accessibility Statement"],
  ["FAQ"],
  ["Contact"],
  ["Events"],
];

const linkClass = "underline-offset-4 hover:underline";
const headingClass = "font-bold uppercase";
const listClass = "mt-4 space-y-4 lg:space-y-6";

function LinkColumn({ title, links }) {
  return (
    <nav aria-label={title} className="min-w-0">
      <h2 className={headingClass}>{title}</h2>
      <ul className={listClass}>
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
 const copyright = "© rhode 2026";

  return (
    <footer className="px-3 mt-8 font-[Helvetica,Arial,sans-serif] text-sm leading-5 tracking-wide text-[#67645f] lg:px-7  lg:text-base lg:leading-6">
      <div className="overflow-hidden rounded-xl bg-[#f1f0ec]">
       {/* rhode big text */}
        <div className="border-b border-[#85827d] px-3.5 py-5 lg:px-[3.5%] lg:pb-[2.5%] lg:pt-[2%]">
          <Link href="/" aria-label="rhode home" className="block">
            <svg viewBox="0 0 1000 300" aria-hidden="true" className="h-auto w-full fill-current">
              <text x="0" y="292" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="400" fontWeight="700">
                rhode
              </text>
            </svg>
          </Link>
        </div>

        <div className="grid lg:grid-cols-[37fr_63fr]">
          {/* Newsletter (UI only). Turn the wrapper into a <form> when you add submit logic. */}
          <div className="border-b border-[#85827d] px-4 pb-10 pt-8 lg:border-b-0 lg:border-r lg:px-6 lg:py-10 xl:px-10">
            <p>Join us on the rhode to an effortless glow.</p>
            <p className="mt-4">Glaze your inbox with tips, tricks &amp; exclusive content from Hailey.</p>

            <div className="mt-5 flex overflow-hidden rounded-xl bg-white focus-within:ring-2 focus-within:ring-[#67645f]">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                autoComplete="email"
                placeholder="Email Address"
                className="min-w-0 flex-1 bg-transparent px-4 py-[15px] text-base leading-5 outline-none placeholder:text-[#67645f] lg:py-3.5 lg:leading-6"
              />
              <button
                type="button"
                className="shrink-0 border-l border-[#85827d] px-5 uppercase sm:px-8"
              >
                Subscribe
              </button>
            </div>

            <p className="mt-5">
              By signing up, you agree to our{" "}
              <Link href="/privacy" className={linkClass}>
                Privacy Policy*
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-[307fr_258fr_307fr] content-start gap-x-3 px-4 pb-4 pt-8 lg:grid-cols-[302fr_252fr_418fr_347fr] lg:px-6 lg:py-10 xl:px-10">
            <LinkColumn title="Navigate" links={navigate} />

            <nav aria-label="Social" className="min-w-0">
              <h2 className={headingClass}>Social</h2>
              <ul className={listClass}>
                {social.map(([label,href, Icon]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${linkClass}`}>
                       <Icon aria-hidden="true" className="size-4 shrink-0" />
                      {label}
                    </a>
                   
                  </li>
                ))}
              </ul>
            </nav>
{/* //officials  */}
            <nav aria-label="Official" className="min-w-0">
  <h2 className={headingClass}>Official</h2>
  <ul className={listClass}>
    {official.map((label) => (
      <li key={label}>{label}</li>
    ))}
  </ul>
</nav>
            <div className="col-span-3 mt-11 lg:col-span-1 lg:mt-0">
              <h2 className={headingClass}>Support</h2>
              <ul className="mt-4 space-y-4">
                <li>We’re here M-F 9am - 5pm PST.</li>
                <li>
                  <Link href="/contact" className={linkClass}>Drop us a note anytime.</Link>
                </li>
                <li>
                  <Link href="/privacy-choices" className={linkClass}>
                    Do Not Sell or Share My Personal Information
                  </Link>
                </li>
                <li>
                  <button type="button" className={`text-left tracking-wide ${linkClass}`}>
                    Cookie Preferences
                  </button>
                </li>
                <li className="hidden lg:list-item">{copyright}</li>
              </ul>
              <p className="mt-6 text-center text-base font-bold text-black lg:mt-4 lg:text-left">Afterpay</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#85827d] px-4 pb-7 pt-5 text-center lg:border-[#c9c7c3] lg:py-7">
          <div className="flex flex-wrap items-center justify-center gap-x-4">
            <label htmlFor="footer-region">Country/region:</label>
            <div className="relative">
              <select
                id="footer-region"
                defaultValue="US"
                className="appearance-none bg-transparent pr-8 font-bold"
              >
                <option value="US">United States (USD $)</option>
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2" />
            </div>
          </div>
          <p className="mt-6 lg:hidden">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
import Link from 'next/link'
export default function Button({borderBg, hoverBg,hoverText, focusText,focusBg,label,href }) {
  return (
    <Link
          href={href}
          className={`mt-1.5 flex items-center justify-center rounded-full border font-[Helvetica,Arial,sans-serif] text-base uppercase transition-colors duration-400 lg:mt-5.5  w-fit px-1.5 ${borderBg} ${hoverBg} ${hoverText} ${focusText} ${focusBg}`}
        >
          {label}
        </Link>
  )
}

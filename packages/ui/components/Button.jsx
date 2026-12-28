import Link from 'next/link'

export default function Button({borderBg, hoverBg,hoverText, focusText, focusBg,label,href }) {
  return (
    <Link
          href={href}
          className={`flex px-2.5 py-1  items-center justify-center rounded-full border ${borderBg} ${hoverBg} ${hoverText} ${focusText} ${focusBg} font-[Helvetica,Arial,sans-serif] duration-400 text-base uppercase transition-colors`}
        >
          {label}
        </Link>
  )
}

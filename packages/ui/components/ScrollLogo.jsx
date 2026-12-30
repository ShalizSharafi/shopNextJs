'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

export default function ScrollLogo() {
  const logoRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: logoRef,
    offset: ['start end', 'start center'],
  })

  const logoScale = useTransform(scrollYProgress, [0, 1], [1.3, 1])

  return (
    <div ref={logoRef} className="overflow-hidden">
      <motion.svg
        viewBox="0 0 1000 300"
        aria-hidden="true"
        style={{ scale: logoScale }}
        className="h-auto w-full fill-current"
      >
        <text
          x="0"
          y="292"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          fontSize="400"
          fontWeight="700"
        >
          rhode
        </text>
      </motion.svg>
    </div>
  )
}
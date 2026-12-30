'use client'

import { motion } from 'motion/react'

export default function RevealSection({ children, className = '' }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        ease: 'easeOut',
      }}
      className={className}
    >
      {children}
    </motion.section>
  )
}
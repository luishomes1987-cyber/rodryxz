'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Direction = 'up' | 'left' | 'right' | 'blur'

const offsets: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 40 },
  left: { x: -50 },
  right: { x: 50 },
  blur: { y: 24 },
}

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className,
}: {
  children: ReactNode
  direction?: Direction
  delay?: number
  className?: string
}) {
  const from = offsets[direction]
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: direction === 'blur' ? 'blur(12px)' : 'blur(0px)', ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

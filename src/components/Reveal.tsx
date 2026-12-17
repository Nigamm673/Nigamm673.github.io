import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Fades content in as it scrolls into view. With reduced motion turned on,
    the global MotionConfig removes the movement and keeps only the fade.
    Use as="li" when the item sits inside a list. */
export function Reveal({ children, delay = 0, className = '', y = 18, as = 'div' }: { children: ReactNode; delay?: number; className?: string; y?: number; as?: 'div' | 'li' }) {
  const Comp = as === 'li' ? motion.li : motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}

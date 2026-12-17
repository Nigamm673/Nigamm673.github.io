import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin bar at the top of the page showing how far you have scrolled. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-clay"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}

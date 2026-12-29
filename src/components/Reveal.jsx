
import { motion, useReducedMotion } from 'framer-motion'

function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()

  const directions = {
    up: { y: 24, x: 0 },
    down: { y: -24, x: 0 },
    left: { x: 24, y: 0 },
    right: { x: -24, y: 0 },
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...(shouldReduceMotion ? {} : directions[direction]),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : delay,
        ease: 'easeOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default Reveal

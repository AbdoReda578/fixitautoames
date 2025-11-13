import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

interface CountUpProps {
  value: number
  duration?: number
  className?: string
  suffix?: string
  prefix?: string
}

export function CountUp({ 
  value, 
  duration = 2,
  className = '',
  suffix = '',
  prefix = ''
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: duration * 1000 })
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [motionValue, isInView, value])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        const displayValue = Math.floor(latest)
        ref.current.textContent = `${prefix}${displayValue.toLocaleString()}${suffix}`
      }
    })
    return () => unsubscribe()
  }, [springValue, prefix, suffix])

  return <motion.span ref={ref} className={className}>0</motion.span>
}
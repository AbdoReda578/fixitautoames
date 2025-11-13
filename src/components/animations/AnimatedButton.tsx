import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface AnimatedButtonProps {
  children: ReactNode
  variant?: 'default' | 'accent' | 'outline' | 'secondary'
  size?: 'default' | 'sm' | 'lg' | 'xl'
  onClick?: () => void
  className?: string
  asChild?: boolean
  type?: 'button' | 'submit' | 'reset'
}

export function AnimatedButton({ 
  children, 
  variant = 'default',
  size = 'default',
  onClick,
  className = '',
  asChild,
  type
}: AnimatedButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Button
        variant={variant}
        size={size}
        onClick={onClick}
        className={className}
        asChild={asChild}
        type={type}
      >
        {children}
      </Button>
    </motion.div>
  )
}
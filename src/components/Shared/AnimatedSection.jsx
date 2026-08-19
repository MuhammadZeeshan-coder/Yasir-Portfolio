import React from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function AnimatedSection({
  children,
  className = '',
  animation = 'fade-up',
  delay = 0,
}) {
  const [ref, isVisible] = useScrollAnimation()

  const animationClasses = {
    'fade-up': 'animate-fade-up',
    'fade-in': 'animate-fade-in',
    'slide-right': 'animate-slide-right',
  }

  const delayClass = delay > 0 ? `animation-delay-${delay}` : ''

  return (
    <div
      ref={ref}
      className={`${isVisible ? animationClasses[animation] : 'opacity-0'} ${delayClass} ${className}`}
    >
      {children}
    </div>
  )
}

export default AnimatedSection

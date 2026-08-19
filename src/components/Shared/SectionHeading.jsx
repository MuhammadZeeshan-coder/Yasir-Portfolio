import React from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function SectionHeading({ eyebrow, title, description, align = 'center', dark = false }) {
  const [ref, isVisible] = useScrollAnimation()

  const alignClass = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center'
  const textColor = dark ? 'text-white' : 'text-text'
  const mutedColor = dark ? 'text-white/60' : 'text-text-muted'

  return (
    <div ref={ref} className={`${alignClass} max-w-3xl ${align === 'center' ? 'mx-auto' : ''} mb-16`}>
      {eyebrow && (
        <span
          className={`inline-block text-sm font-semibold tracking-widest uppercase text-accent mb-4 ${
            isVisible ? 'animate-fade-up' : 'opacity-0'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold ${textColor} mb-6 leading-tight ${
          isVisible ? 'animate-fade-up animation-delay-200' : 'opacity-0'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base md:text-lg ${mutedColor} leading-relaxed ${
            isVisible ? 'animate-fade-up animation-delay-400' : 'opacity-0'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading

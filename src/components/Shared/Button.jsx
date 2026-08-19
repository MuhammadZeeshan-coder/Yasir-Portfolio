import React from 'react'
import { ArrowRight } from 'lucide-react'

function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  className = '',
  showArrow = false,
}) {
  const baseClasses =
    'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2'

  const variantClasses = {
    primary:
      'bg-accent text-primary-dark hover:bg-accent-light focus:ring-accent',
    secondary:
      'bg-primary text-white hover:bg-primary-light focus:ring-primary',
    outline:
      'border-2 border-accent text-accent hover:bg-accent hover:text-primary-dark focus:ring-accent',
    ghost:
      'text-accent hover:bg-accent/10 focus:ring-accent',
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} className={`group ${classes}`}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={`group ${classes}`}>
      {content}
    </button>
  )
}

export default Button

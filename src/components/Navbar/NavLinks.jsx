import React from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

function NavLinks({ mobile = false, onClick }) {
  const baseClasses = mobile
    ? 'block py-3 text-lg font-medium text-white hover:text-accent transition-colors duration-200'
    : 'text-sm font-medium text-text hover:text-accent transition-colors duration-200'

  return (
    <>
      {navLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onClick}
          className={baseClasses}
        >
          {link.label}
        </a>
      ))}
    </>
  )
}

export default NavLinks

import React from 'react'
import { Linkedin, Twitter, Instagram, Github, ArrowUpRight } from 'lucide-react'
import Container from '../Shared/Container'

const footerLinks = {
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  services: [
    'Digital Marketing Strategy',
    'SEO Optimization',
    'Social Media Management',
    'WordPress Development',
    'Sales & Marketing Strategy',
    'Lead Generation',
  ],
}

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/muhammad-yasir-a50a79413/', label: 'LinkedIn' },
]

function Footer() {
  return (
    <footer className="bg-primary text-white py-16 md:py-20">
      <Container>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-primary-dark font-bold text-lg font-['Poppins']">Y</span>
              </div>
              <span className="text-lg font-bold font-['Poppins']">Muhammad Yasir</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              WordPress Developer & Digital Marketing Specialist focused on SEO, social media, websites, and business growth.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-white mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-accent text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((service) => (
                <li key={service}>
                  <span className="text-white/60 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-bold text-white mb-4">Ready to Grow?</h4>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Let's discuss how we can work together to achieve your business goals.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-primary-dark text-sm font-semibold rounded-lg hover:bg-accent-light transition-colors duration-300"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Muhammad Yasir. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Built with React, Tailwind CSS & attention to detail.
          </p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer

import React from 'react'
import { Target, Search, Share2, Monitor, TrendingUp, Users, BarChart3, Award, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import { servicesData } from '../../data/services'

const iconMap = {
  Target,
  Search,
  Share2,
  Monitor,
  TrendingUp,
  Users,
  BarChart3,
  Award,
}

function ServiceCard({ title, description, icon, index }) {
  const IconComponent = iconMap[icon] || Target

  return (
    <AnimatedSection animation="fade-up" delay={index * 100}>
      <div className="group bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-accent/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer h-full">
        <div className="flex items-start justify-between mb-5">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
            <IconComponent className="w-6 h-6 text-accent" />
          </div>
          <ArrowUpRight className="w-5 h-5 text-text-light group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
        </div>

        <h3 className="text-lg font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
          {title}
        </h3>

        <p className="text-text-muted text-sm leading-relaxed">{description}</p>
      </div>
    </AnimatedSection>
  )
}

function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="What I Do"
          description="Comprehensive digital marketing and business growth services designed to deliver measurable results."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.id} {...service} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Services

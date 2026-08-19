import React from 'react'
import { Briefcase, Cpu, TrendingUp, Layers, Heart, BookOpen } from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import { whyWorkData } from '../../data/whyWorkData'

const iconMap = {
  Briefcase,
  Cpu,
  TrendingUp,
  Layers,
  Heart,
  BookOpen,
}

function WhyWork() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Why Work With Me"
          title="The Difference I Bring"
          description="A unique combination of skills, mindset, and approach that delivers real business results."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyWorkData.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Briefcase
            return (
              <AnimatedSection key={item.title} animation="fade-up" delay={index * 100}>
                <div className="group bg-background rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-accent/30 transition-all duration-300 hover:shadow-lg h-full">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-accent" />
                  </div>

                  <h3 className="text-lg font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default WhyWork

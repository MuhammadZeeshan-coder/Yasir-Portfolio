import React from 'react'
import { Search, BarChart2, Lightbulb, Rocket, Settings, TrendingUp } from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import { processData } from '../../data/process'

const iconMap = {
  Search,
  BarChart2,
  Lightbulb,
  Rocket,
  Settings,
  TrendingUp,
}

function Process() {
  return (
    <section id="process" className="py-20 md:py-28 bg-background">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="How I Work"
          description="A proven six-step methodology that turns business challenges into growth opportunities."
        />

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-16 left-0 right-0 h-px bg-gray-200" />

            <div className="grid grid-cols-6 gap-6">
              {processData.map((step, index) => {
                const IconComponent = iconMap[step.icon] || Search
                return (
                  <AnimatedSection key={step.step} animation="fade-up" delay={index * 100}>
                    <div className="relative text-center">
                      {/* Step Number & Icon */}
                      <div className="relative z-10 w-14 h-14 mx-auto bg-white rounded-2xl border-2 border-accent shadow-md flex items-center justify-center mb-6">
                        <IconComponent className="w-6 h-6 text-accent" />
                      </div>

                      <div className="text-3xl font-bold text-accent/20 mb-2">{step.step}</div>
                      <h3 className="text-lg font-bold text-primary mb-2">{step.title}</h3>
                      <p className="text-sm text-text-muted leading-relaxed">{step.description}</p>
                    </div>
                  </AnimatedSection>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden max-w-xl mx-auto">
          {processData.map((step, index) => {
            const IconComponent = iconMap[step.icon] || Search
            return (
              <AnimatedSection key={step.step} animation="fade-up" delay={index * 100}>
                <div className="relative pl-16 pb-10 last:pb-0">
                  {/* Timeline line */}
                  <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200">
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-accent rounded-full border-2 border-white shadow-sm" />
                  </div>

                  <div className="absolute left-0 top-0 w-12 h-12 bg-white rounded-xl border-2 border-accent shadow-md flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-accent" />
                  </div>

                  <div className="text-2xl font-bold text-accent/20 mb-1">{step.step}</div>
                  <h3 className="text-lg font-bold text-primary mb-2">{step.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{step.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default Process

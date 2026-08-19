import React from 'react'
import { Briefcase, MapPin, Calendar } from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import { experiencesData } from '../../data/experience'

function ExperienceItem({ company, position, duration, location, description, isPlaceholder, index }) {
  return (
    <AnimatedSection animation="fade-up" delay={index * 150}>
      <div className="relative pl-8 md:pl-12 pb-12 last:pb-0">
        {/* Timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-accent rounded-full border-2 border-white shadow-sm" />
        </div>

        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-accent/30 transition-all duration-300 hover:shadow-lg">
          {isPlaceholder && (
            <span className="inline-block text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-md mb-3">
              Placeholder — Update with your information
            </span>
          )}

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
            <div>
              <h3 className="text-xl font-bold text-primary">{position}</h3>
              <p className="text-accent font-semibold">{company}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-text-muted mb-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {duration}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {location}
            </span>
          </div>

          <ul className="space-y-2">
            {description.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-text-muted text-sm leading-relaxed">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AnimatedSection>
  )
}

function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 bg-background">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Professional Journey"
          description="A track record of delivering results across sales, marketing, and digital growth roles."
        />

        <div className="max-w-3xl mx-auto">
          {experiencesData.map((exp, index) => (
            <ExperienceItem key={exp.id} {...exp} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Experience

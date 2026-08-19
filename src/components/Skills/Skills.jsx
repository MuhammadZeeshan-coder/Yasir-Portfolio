import React from 'react'
import { TrendingUp, Globe, Search, Share2, Monitor, BarChart3 } from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import { skillsData } from '../../data/skills'

const iconMap = {
  TrendingUp,
  Globe,
  Search,
  Share2,
  Monitor,
  BarChart3,
}

function SkillCard({ category, icon, skills, index }) {
  const IconComponent = iconMap[icon] || TrendingUp

  return (
    <AnimatedSection animation="fade-up" delay={index * 100}>
      <div className="group bg-surface rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full">
        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors duration-300">
          <IconComponent className="w-6 h-6 text-accent" />
        </div>

        <h3 className="text-xl font-bold text-primary mb-4">{category}</h3>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-3 py-1.5 bg-background-alt text-text text-sm font-medium rounded-lg border border-gray-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-background">
      <Container>
        <SectionHeading
          eyebrow="Expertise"
          title="Skills That Drive Results"
          description="A comprehensive skill set spanning sales, digital marketing, SEO, social media, WordPress development, and business growth."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skill, index) => (
            <SkillCard key={skill.category} {...skill} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Skills

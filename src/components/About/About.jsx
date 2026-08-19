import React from 'react'
import { Check, Award, Briefcase } from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import Button from '../Shared/Button'

const strengths = [
  'Sales Strategy & Execution',
  'Digital Marketing Campaigns',
  'SEO & Search Visibility',
  'Social Media Management',
  'WordPress Development',
  'Business Growth Planning',
]

function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="Bridging Strategy & Digital Execution"
          description="I combine marketing knowledge with technical skills to understand both business objectives and digital implementation."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image Area */}
          <AnimatedSection animation="fade-up">
            <div className="relative">
              <div className="aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-primary-light shadow-2xl">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center border-4 border-accent/30">
                      <span className="text-6xl font-bold text-accent font-['Poppins']">Y</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Muhammad Yasir</h3>
                    <p className="text-white/70">Digital Marketing Specialist</p>
                  </div>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Award className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">5+</div>
                    <div className="text-sm text-text-muted">Core Skill Areas</div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right - Content */}
          <div>
            <AnimatedSection animation="fade-up" delay={200}>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6 leading-tight">
                Sales, Marketing, Digital & Technology — All Working Together for Your Growth
              </h3>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <p className="text-text-muted leading-relaxed mb-6">
                I work across Sales, Marketing, Digital, Technology, and Business Growth. 
                My combination of marketing knowledge and technical skills allows me to understand 
                both business objectives and digital execution — connecting strategy with practical implementation.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={600}>
              <p className="text-text-muted leading-relaxed mb-8">
                Marketing isn't just about visibility — it's about turning attention into meaningful business growth. 
                I help businesses build stronger digital visibility, connect with the right audience, and create 
                sustainable growth through data-driven strategies and consistent execution.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={800}>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {strengths.map((strength, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-accent" />
                    </div>
                    <span className="text-sm font-medium text-text">{strength}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={1000}>
              <Button href="#contact" variant="primary" showArrow>
                Discuss Your Project
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About

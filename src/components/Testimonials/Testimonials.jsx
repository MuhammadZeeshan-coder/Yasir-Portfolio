import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import { testimonialsData } from '../../data/testimonials'

function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonialsData.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length)

  const testimonial = testimonialsData[current]

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-primary text-white">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What Clients Say"
          description="Feedback from businesses and professionals I've worked with."
          dark
        />

        <AnimatedSection animation="fade-up">
          <div className="max-w-4xl mx-auto">
            {testimonial.isPlaceholder && (
              <div className="text-center mb-8">
                <span className="inline-block text-xs font-medium text-accent bg-accent/20 px-3 py-1.5 rounded-lg">
                  Placeholder — Replace with actual testimonials
                </span>
              </div>
            )}

            <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
              <Quote className="w-12 h-12 text-accent/30 mb-6" />

              <blockquote className="text-lg md:text-xl lg:text-2xl font-medium text-white/90 leading-relaxed mb-8">
                "{testimonial.message}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-xl">
                  {testimonial.name[0] || 'C'}
                </div>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-white/60 text-sm">
                    {testimonial.role} {testimonial.company && `at ${testimonial.company}`}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                <div className="flex gap-2">
                  {testimonialsData.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrent(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                        idx === current ? 'bg-accent w-8' : 'bg-white/30 hover:bg-white/50'
                      }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={prev}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={next}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  )
}

export default Testimonials

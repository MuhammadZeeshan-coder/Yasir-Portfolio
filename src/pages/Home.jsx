import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import About from '../components/About/About'
import Skills from '../components/Skills/Skills'
import Services from '../components/Services/Services'
import Experience from '../components/Experience/Experience'
import Projects from '../components/Projects/Projects'
import Metrics from '../components/Metrics/Metrics'
import WhyWork from '../components/WhyWork/WhyWork'
import Process from '../components/Process/Process'
import Testimonials from '../components/Testimonials/Testimonials'
import Contact from '../components/Contact/Contact'
import Footer from '../components/Footer/Footer'

function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <Projects />
      <Metrics />
      <WhyWork />
      <Process />
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-primary text-white text-center">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Let's Build Something That <span className="text-accent">Grows</span>.
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Whether you need stronger digital visibility, better social media presence,
              a high-performing WordPress website, or a focused marketing strategy,
              let's turn your goals into action.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary-dark font-semibold rounded-xl hover:bg-accent-light transition-colors duration-300"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}

export default Home

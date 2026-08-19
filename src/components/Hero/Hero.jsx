import React from 'react'
import { ArrowRight, BarChart3, TrendingUp, Users, Target } from 'lucide-react'
import Button from '../Shared/Button'

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-background via-background to-background-alt"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              <div className="animate-fade-up">
                <span className="inline-block text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-accent mb-4 sm:mb-6">
                  WORDPRESS • SEO • DIGITAL MARKETING
                </span>
              </div>

              <h1 className="animate-fade-up animation-delay-200 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-[1.1] mb-6">
                Turning Marketing Into{' '}
                <span className="text-accent">Measurable</span> Business Growth.
              </h1>

              <p className="animate-fade-up animation-delay-400 text-base sm:text-lg md:text-xl text-text-muted leading-relaxed mb-8 max-w-xl">
                I’m Muhammad Yasir — a WordPress Developer and Digital Marketing Specialist focused on SEO, social media, websites, and practical business growth.
              </p>

              <div className="animate-fade-up animation-delay-600 flex flex-col sm:flex-row gap-4 mb-12">
                <Button href="#contact" variant="primary" size="lg" showArrow>
                  Let's Work Together
                </Button>
                <Button href="#projects" variant="outline" size="lg">
                  View My Work
                </Button>
              </div>

              {/* Stats Row */}
              <div className="animate-fade-up animation-delay-800 grid grid-cols-3 gap-4 sm:gap-8">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-primary">4+</div>
                  <div className="text-xs sm:text-sm text-text-muted mt-1">Featured Projects</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-primary">5+</div>
                  <div className="text-xs sm:text-sm text-text-muted mt-1">Core Skill Areas</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-primary">10+</div>
                  <div className="text-xs sm:text-sm text-text-muted mt-1">Digital Focus Areas</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Main visual card */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-light rounded-3xl shadow-2xl flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center border-4 border-accent/30">
                      <span className="text-5xl sm:text-6xl font-bold text-accent font-['Poppins']">Y</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Muhammad Yasir</h3>
                    <p className="text-white/70 text-sm sm:text-base">
                      Digital Marketing & Business Growth
                    </p>
                  </div>
                </div>

                {/* Floating cards */}
                <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-white rounded-2xl shadow-xl p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-xs text-text-muted">Growth</div>
                      <div className="text-sm font-bold text-primary">SEO</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-2xl shadow-xl p-4 animate-float animation-delay-400">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs text-text-muted">Analytics</div>
                      <div className="text-sm font-bold text-primary">Tracking</div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-1/2 -right-8 sm:-right-12 bg-white rounded-2xl shadow-xl p-4 animate-float animation-delay-200 hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                      <Target className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="text-xs text-text-muted">Strategy</div>
                      <div className="text-sm font-bold text-primary">Focused</div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-1/4 -left-8 sm:-left-12 bg-white rounded-2xl shadow-xl p-4 animate-float animation-delay-600 hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                      <Users className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-xs text-text-muted">Audience</div>
                      <div className="text-sm font-bold text-primary">Engaged</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

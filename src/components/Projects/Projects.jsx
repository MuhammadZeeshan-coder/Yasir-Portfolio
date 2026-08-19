import React, { useState } from 'react'
import { ArrowRight, X, BarChart3, Target, TrendingUp } from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import Button from '../Shared/Button'
import { projectsData } from '../../data/projects'

function ProjectCard({ project, onClick, index }) {
  return (
    <AnimatedSection animation="fade-up" delay={index * 150}>
      <div
        onClick={() => onClick(project)}
        className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-accent/30 transition-all duration-300 hover:shadow-xl cursor-pointer h-full"
      >
        {/* Image Placeholder */}
        <div className="aspect-video bg-gradient-to-br from-primary to-primary-light flex items-center justify-center relative overflow-hidden">
          <div className="text-center p-6">
            <span className="text-6xl font-bold text-white/20 font-['Poppins']">{project.category[0]}</span>
          </div>
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-block text-xs font-semibold text-white bg-accent/90 px-3 py-1.5 rounded-lg backdrop-blur-sm">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2">
            {project.challenge}
          </p>

          {/* Tools */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tools.slice(0, 3).map((tool, idx) => (
              <span
                key={idx}
                className="text-xs font-medium text-text-muted bg-background-alt px-2 py-1 rounded-md"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="flex items-center text-accent text-sm font-semibold">
            View Case Study
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

function ProjectModal({ project, onClose }) {
  if (!project) return null

  const metricLabels = {
    traffic: 'Traffic Increase',
    rankings: 'Keywords Ranked',
    conversions: 'Conversion Rate',
    followers: 'Follower Growth',
    engagement: 'Engagement Rate',
    leads: 'Leads Generated',
    speed: 'Speed Improvement',
    bounce: 'Bounce Rate',
    cpa: 'Cost Per Acquisition',
    quality: 'Lead Quality',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">{project.category}</span>
            <h3 className="text-xl font-bold text-primary mt-1">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 text-text" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {project.isPlaceholder && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              <strong>Placeholder Project:</strong> Replace with your actual case study data, images, and metrics.
            </div>
          )}

          <div>
            <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Challenge</h4>
            <p className="text-text-muted leading-relaxed">{project.challenge}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Strategy</h4>
            <p className="text-text-muted leading-relaxed">{project.strategy}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Execution</h4>
            <p className="text-text-muted leading-relaxed">{project.execution}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Result</h4>
            <p className="text-text-muted leading-relaxed">{project.result}</p>
          </div>

          {/* Metrics */}
          <div className="bg-background-alt rounded-xl p-6">
            <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Key Metrics</h4>
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(project.metrics).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="text-2xl font-bold text-accent">{value}</div>
                  <div className="text-xs text-text-muted mt-1">{metricLabels[key] || key}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Tools Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool, idx) => (
                <span
                  key={idx}
                  className="text-sm font-medium text-text bg-gray-100 px-3 py-1.5 rounded-lg"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="py-20 md:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Case Studies"
          title="Marketing Projects & Results"
          description="Real-world marketing challenges solved with strategic thinking, digital expertise, and consistent execution."
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={setSelectedProject}
              index={index}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="#contact" variant="outline" showArrow>
            Discuss Your Project
          </Button>
        </div>
      </Container>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

export default Projects

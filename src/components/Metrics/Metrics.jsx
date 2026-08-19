import React from 'react'

function Metrics() {
  const metrics = [
    { value: '4', suffix: '+', label: 'Featured Projects' },
    { value: '5', suffix: '+', label: 'Core Skill Areas' },
    { value: '8', suffix: '+', label: 'Services Offered' },
    { value: '1', suffix: '', label: 'Developer + Marketer' },
  ]

  return (
    <section className="py-16 md:py-20 bg-primary text-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                  {metric.value}{metric.suffix}
                </div>
                <div className="text-white/70 text-sm md:text-base">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Metrics

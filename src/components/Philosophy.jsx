import React from 'react'
import { Quote, Heart, Brain, Sparkles, Target } from 'lucide-react'

const Philosophy = () => {
  const principles = [
    {
      icon: Heart,
      title: 'Focus is Love',
      description: 'Directed inward, focus becomes the foundation of mastery and self-understanding.',
      color: 'text-red-400'
    },
    {
      icon: Brain,
      title: 'Systems Thinking',
      description: 'I study systems — digital, human, and conceptual — to understand how the world ticks.',
      color: 'text-purple-400'
    },
    {
      icon: Sparkles,
      title: 'Code as Expression',
      description: 'Technology is more than functionality. It\'s expression, reflection, and mastery.',
      color: 'text-yellow-400'
    },
    {
      icon: Target,
      title: 'Conscious Creation',
      description: 'I build tools and apps that mirror consciousness: logical, emotional, and aware.',
      color: 'text-blue-400'
    }
  ]

  return (
    <section id="philosophy" className="py-20 md:py-32 bg-darker/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Philosophy & Mindset</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          </div>

          {/* Main Quote */}
          <div className="glass p-8 md:p-12 rounded-lg mb-12 relative overflow-hidden">
            <Quote className="absolute top-4 left-4 w-16 h-16 text-primary/20" />
            <Quote className="absolute bottom-4 right-4 w-16 h-16 text-secondary/20 rotate-180" />
            <div className="relative z-10 text-center">
              <p className="text-2xl md:text-3xl lg:text-4xl font-light text-slate-200 italic mb-6 leading-relaxed">
                "Focus is love — directed inward."
              </p>
              <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
                I study systems — digital, human, and conceptual — to understand how the world ticks.
                Technology, for me, is more than functionality. It's expression, reflection, and mastery.
              </p>
            </div>
          </div>

          {/* Principles Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {principles.map((principle, index) => {
              const Icon = principle.icon
              return (
                <div
                  key={index}
                  className="glass glass-hover p-6 rounded-lg"
                >
                  <Icon className={`w-10 h-10 ${principle.color} mb-4`} />
                  <h3 className="text-xl font-bold text-white mb-3">{principle.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{principle.description}</p>
                </div>
              )
            })}
          </div>

          {/* Closing Statement */}
          <div className="text-center">
            <p className="text-xl md:text-2xl font-semibold gradient-text">
              I am Bassline. I create, I analyze, I evolve.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Philosophy

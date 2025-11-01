import React from 'react'
import { User, GraduationCap, Code, Brain } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-image-section">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">About Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6 text-slate-300 leading-relaxed">
              <p className="text-lg">
                I'm <span className="text-primary font-semibold">Babongile Ncube</span>, 
                also known as <span className="text-secondary font-semibold">Bassline</span>. 
                I code to express ideas, truth, and balance.
              </p>
              
              <p>
                My journey began at the <span className="text-primary">University of Mpumalanga</span>, 
                pursuing a Diploma in ICT, tutoring first-year students in Java and Python, 
                and discovering a fascination with systems — both human and digital.
              </p>
              
              <p>
                I'm introspective by nature, analyzing behavior, thought patterns, and the mechanics 
                of life itself. I build apps and systems not only to solve problems, but to reflect 
                understanding, precision, and purpose.
              </p>
              
              <p className="text-primary font-medium italic">
                Focus is my mantra. Honesty is my rule. Growth is my path.
              </p>
              
              <p>
                I am committed to turning ideas into reality, one line of code at a time.
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass glass-hover p-6 rounded-lg text-center">
                <GraduationCap className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-white mb-2">Education</h3>
                <p className="text-sm text-slate-400">Diploma in ICT</p>
                <p className="text-xs text-slate-500">UMP</p>
              </div>

              <div className="glass glass-hover p-6 rounded-lg text-center">
                <Code className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-white mb-2">Role</h3>
                <p className="text-sm text-slate-400">Full-Stack</p>
                <p className="text-xs text-slate-500">Developer</p>
              </div>

              <div className="glass glass-hover p-6 rounded-lg text-center">
                <User className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-white mb-2">Tutor</h3>
                <p className="text-sm text-slate-400">Java & Python</p>
                <p className="text-xs text-slate-500">UMP</p>
              </div>

              <div className="glass glass-hover p-6 rounded-lg text-center">
                <Brain className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="font-semibold text-white mb-2">Mindset</h3>
                <p className="text-sm text-slate-400">Introspective</p>
                <p className="text-xs text-slate-500">Analytical</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

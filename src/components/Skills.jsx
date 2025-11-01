import React from 'react'
import { Code2, Server, Database, Wrench, Palette } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Frontend',
      color: 'text-mature-gold',
      bgColor: 'bg-mature-gold/10',
      borderColor: 'border-mature-gold/30',
      description: 'Building responsive and interactive user interfaces',
      skills: [
        { name: 'React', desc: 'Component-based library for building dynamic UIs with hooks and state management' },
        { name: 'React Native', desc: 'Cross-platform mobile development framework for iOS and Android' },
        { name: 'HTML', desc: 'Semantic markup language for structuring web content and accessibility' },
        { name: 'CSS', desc: 'Styling language for responsive design, animations, and modern layouts' },
        { name: 'JavaScript', desc: 'Dynamic programming language for interactive web applications and DOM manipulation' }
      ]
    },
    {
      icon: Server,
      title: 'Backend',
      color: 'text-mature-sage',
      bgColor: 'bg-mature-sage/10',
      borderColor: 'border-mature-sage/30',
      description: 'Server-side development and API architecture',
      skills: [
        { name: 'Node.js', desc: 'JavaScript runtime for building scalable server-side applications' },
        { name: 'Express', desc: 'Minimalist web framework for Node.js with middleware support' },
        { name: 'Java EE', desc: 'Enterprise Java platform for robust, scalable business applications' },
        { name: 'Jakarta EE', desc: 'Modern evolution of Java EE for cloud-native enterprise development' }
      ]
    },
    {
      icon: Database,
      title: 'Databases',
      color: 'text-mature-slate',
      bgColor: 'bg-mature-slate/10',
      borderColor: 'border-mature-slate/30',
      description: 'Data storage and management solutions',
      skills: [
        { name: 'PostgreSQL', desc: 'Advanced open-source relational database with ACID compliance' },
        { name: 'MongoDB', desc: 'NoSQL document database for flexible, scalable data storage' },
        { name: 'MariaDB', desc: 'High-performance MySQL fork with enhanced features and security' },
        { name: 'Redis', desc: 'In-memory data structure store for caching and real-time applications' }
      ]
    },
    {
      icon: Wrench,
      title: 'DevOps / Tools',
      color: 'text-mature-bronze',
      bgColor: 'bg-mature-bronze/10',
      borderColor: 'border-mature-bronze/30',
      description: 'Development workflow and deployment automation',
      skills: [
        { name: 'Docker', desc: 'Containerization platform for consistent deployment across environments' },
        { name: 'Traefik', desc: 'Modern reverse proxy and load balancer for microservices' },
        { name: 'GitHub', desc: 'Version control and collaboration platform with CI/CD integration' },
        { name: 'Postman', desc: 'API development and testing tool for REST and GraphQL services' },
        { name: 'VS Code', desc: 'Extensible code editor with debugging and Git integration' }
      ]
    },
    {
      icon: Palette,
      title: 'Design / UI',
      color: 'text-mature-stone',
      bgColor: 'bg-mature-stone/10',
      borderColor: 'border-mature-stone/30',
      description: 'User experience and visual design',
      skills: [
        { name: 'Figma', desc: 'Collaborative design tool for prototyping and UI/UX design' },
        { name: 'Tailwind CSS', desc: 'Utility-first CSS framework for rapid custom design development' },
        { name: 'Glassmorphism', desc: 'Modern design trend using transparency and blur effects' }
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 md:py-32 bg-darker/50 relative overflow-hidden">
      {/* Floating cartoon shapes */}
      <div className="cartoon-shape"></div>
      <div className="cartoon-shape"></div>
      <div className="cartoon-shape"></div>
      <div className="cartoon-shape"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Skills & Tech Stack</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <div
                  key={index}
                  className={`glass glass-hover p-6 rounded-lg group cartoon-shadow border-2 ${category.borderColor} ${category.bgColor} hover:animate-pulse-color transition-all duration-300`}
                >
                  <div className="flex items-center mb-3">
                    <Icon className={`w-8 h-8 ${category.color} mr-3 animate-bounce-slow`} />
                    <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">{category.description}</p>
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <div
                        key={skillIndex}
                        className="group/skill"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-slate-200 font-medium text-sm">{skill.name}</span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300">
                          {skill.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

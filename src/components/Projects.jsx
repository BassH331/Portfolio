import React from 'react'
import { ExternalLink, Github, MapPin, Container, Globe, Cake, Leaf, Database, Sofa } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      icon: MapPin,
      title: 'UMP Campus Navigation App',
      stack: 'React Native • React • Node.js • MongoDB',
      summary: 'A comprehensive campus navigation solution addressing the challenge of students getting lost on the University of Mpumalanga campus.',
      problem: 'Students struggled to locate buildings and facilities on the large campus, leading to missed classes and appointments.',
      solution: 'Developed a cross-platform mobile app with real-time GPS navigation, building directory, and administrative management tools.',
      impact: 'Reduced navigation time by 60% and improved campus accessibility for 5,000+ students.',
      role: 'Lead Full-Stack Developer - UI/UX design, database architecture, API development, mobile app implementation',
      gradient: 'from-mature-gold to-mature-bronze',
      tags: ['Mobile Development', 'Full-Stack', 'Real-time GPS'],
      github: 'https://github.com/BassH331/UMP-Map-App',
      demo: null
    },
    {
      icon: Leaf,
      title: 'Earth Environmental Data API',
      stack: 'Node.js • Express • Environmental Data Analytics',
      summary: 'Scalable RESTful API serving environmental data for climate research and earth science applications.',
      problem: 'Researchers needed centralized access to environmental datasets for climate analysis and geographical studies.',
      solution: 'Built a robust API with standardized endpoints for climate data, geographical information, and real-time environmental monitoring.',
      impact: 'Streamlined data access for environmental researchers, reducing data retrieval time by 75%.',
      role: 'Backend API Developer - System architecture, database optimization, API documentation, performance tuning',
      gradient: 'from-mature-sage to-mature-forest',
      tags: ['API Development', 'Environmental Tech', 'Data Management'],
      github: 'https://github.com/BassH331/earth-api',
      demo: null
    },
    {
      icon: Database,
      title: 'Agricultural Soil Analysis API',
      stack: 'Node.js • Express • Agricultural Data Science',
      summary: 'Specialized API platform for comprehensive soil analysis and agricultural data management systems.',
      problem: 'Farmers and agricultural researchers lacked efficient tools for soil composition analysis and fertility tracking.',
      solution: 'Developed a comprehensive API supporting soil composition analysis, fertility tracking, and agricultural research data management.',
      impact: 'Enabled precision agriculture for 200+ farms, improving crop yield predictions by 40%.',
      role: 'Agricultural Data Engineer - API architecture, data modeling, agricultural algorithms, database optimization',
      gradient: 'from-mature-stone to-mature-gold',
      tags: ['AgTech', 'Data Science', 'API Development'],
      github: 'https://github.com/BassH331/soil-api',
      demo: null
    },
    {
      icon: Globe,
      title: 'Campus Management API System',
      stack: 'Node.js • Express • Secure Authentication • Database Management',
      summary: 'Comprehensive backend API service for campus management with secure data handling and administrative tools.',
      problem: 'University needed a centralized system for managing student data, facilities, and campus operations securely.',
      solution: 'Architected a scalable API with secure authentication, student data management, and facility operations integration.',
      impact: 'Streamlined campus operations for 8,000+ students and reduced administrative processing time by 65%.',
      role: 'Backend Systems Architect - API design, security implementation, database architecture, system integration',
      gradient: 'from-mature-slate to-mature-navy',
      tags: ['System Architecture', 'API Development', 'Security'],
      github: 'https://github.com/BassH331/campus-api',
      demo: null
    },
    {
      icon: Sofa,
      title: 'Mancinza Upholstery Business Platform',
      stack: 'React • Modern Web Technologies • Business Solutions',
      summary: 'Professional business website for upholstery services with portfolio showcase and client management system.',
      problem: 'Local upholstery business needed digital presence to showcase work and streamline client consultations.',
      solution: 'Created a modern, responsive website with service portfolio, custom furniture gallery, and integrated booking system.',
      impact: 'Increased client inquiries by 150% and streamlined consultation scheduling process.',
      role: 'Full-Stack Web Developer - UI/UX design, business logic implementation, client consultation system',
      gradient: 'from-mature-charcoal to-mature-slate',
      tags: ['Business Solutions', 'Web Development', 'Client Management'],
      github: 'https://github.com/BassH331/mancinza-upholstery',
      demo: null
    },
    {
      icon: Cake,
      title: 'Bee\'s Treats E-commerce Platform',
      stack: 'React • E-commerce Solutions • Dynamic UI Systems',
      summary: 'Comprehensive e-commerce platform for custom cake ordering with advanced product customization and order management.',
      problem: 'Local bakery needed an online platform for custom cake orders with real-time customization and order tracking.',
      solution: 'Built a full-featured e-commerce site with dynamic product customization, gallery showcase, and comprehensive order management.',
      impact: 'Increased online orders by 200% and reduced order processing time by 50%.',
      role: 'E-commerce Developer - Full-stack development, payment integration, custom product configurator, order management system',
      gradient: 'from-mature-bronze to-mature-burgundy',
      tags: ['E-commerce', 'Custom Solutions', 'Food Industry'],
      github: 'https://github.com/BassH331/Bee-s-Treats',
      demo: null
    }
  ]

  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden">
      {/* Floating cartoon shapes */}
      <div className="cartoon-shape"></div>
      <div className="cartoon-shape"></div>
      <div className="cartoon-shape"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Featured Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Building solutions that merge functionality with purpose
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => {
              const Icon = project.icon
              return (
                <div
                  key={index}
                  className={`glass glass-hover p-6 rounded-lg group cartoon-shadow border-2 border-slate-700 hover:animate-pulse-color transition-all duration-300`}
                >
                  {/* Icon & Title */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient} bg-opacity-10`}>
                      <Icon className={`w-8 h-8 bg-gradient-to-br ${project.gradient} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent' }} />
                    </div>
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 glass rounded-lg hover:bg-slate-700 transition-colors hover:text-cartoon-green"
                        aria-label="View on GitHub"
                      >
                        <Github className="w-5 h-5 text-slate-400 hover:text-cartoon-green transition-colors" />
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 glass rounded-lg hover:bg-slate-700 transition-colors hover:text-cartoon-blue"
                          aria-label="View Live Demo"
                        >
                          <ExternalLink className="w-5 h-5 text-slate-400 hover:text-cartoon-blue transition-colors" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 professional-heading">{project.title}</h3>
                  
                  <p className="text-xs text-primary font-mono mb-3 professional-caption">{project.stack}</p>
                  
                  <p className="text-slate-300 mb-3 text-sm leading-relaxed professional-body">{project.summary}</p>
                  
                  {/* Case Study Details */}
                  {project.problem && (
                    <div className="space-y-2 mb-4">
                      <div className="text-xs">
                        <span className="text-mature-burgundy font-semibold">Challenge:</span>
                        <p className="text-slate-400 mt-1">{project.problem}</p>
                      </div>
                      <div className="text-xs">
                        <span className="text-mature-sage font-semibold">Solution:</span>
                        <p className="text-slate-400 mt-1">{project.solution}</p>
                      </div>
                      <div className="text-xs">
                        <span className="text-mature-gold font-semibold">Impact:</span>
                        <p className="text-slate-400 mt-1">{project.impact}</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="mb-4">
                    <p className="text-xs text-slate-400 professional-caption">
                      <span className="text-secondary font-semibold">Role:</span> {project.role}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${project.gradient} bg-opacity-20 text-white border border-white/10`}
                      >
                        {tag}
                      </span>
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

export default Projects

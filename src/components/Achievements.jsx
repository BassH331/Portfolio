import React, { useState } from 'react'
import { Award, GraduationCap, Users, Trophy, ExternalLink, Eye } from 'lucide-react'
import hackathonCert from '../assets/images/Hackathon MAISH 3RD PLACE(As scrum master).jpg'
import ibmCert from '../assets/images/IBM Z Datathon 2025 Winner Certificate_Babongile Ncube.pdf'
import cyberCert from '../assets/images/NEMCSM2024_5_Cybersecurity Masterclass.pdf'

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const achievements = [
    {
      icon: Trophy,
      title: 'IBM Z Datathon 2025 Winner',
      subtitle: 'First Place Champion',
      description: 'Winner of IBM Z Datathon 2025 - Excellence in data analysis, machine learning, and innovative problem-solving',
      color: 'from-cartoon-blue to-cartoon-cyan',
      image: null,
      certificate: ibmCert,
      type: 'pdf'
    },
    {
      icon: Award,
      title: 'Hackathon MAISH 3rd Place',
      subtitle: 'Scrum Master Leadership',
      description: 'Achieved 3rd place in MAISH Hackathon while serving as Scrum Master, demonstrating leadership and technical excellence',
      color: 'from-cartoon-orange to-cartoon-red',
      image: hackathonCert,
      certificate: hackathonCert,
      type: 'image'
    },
    {
      icon: GraduationCap,
      title: 'Cybersecurity Masterclass',
      subtitle: 'NEMCSM 2024',
      description: 'Completed advanced cybersecurity training covering modern security practices and threat mitigation strategies',
      color: 'from-cartoon-green to-cartoon-lime',
      image: null,
      certificate: cyberCert,
      type: 'pdf'
    },
    {
      icon: Users,
      title: 'Academic Tutor',
      subtitle: 'Java & Python',
      description: 'Mentored first-year students at the University of Mpumalanga in programming fundamentals and software development',
      color: 'from-cartoon-purple to-cartoon-pink',
      image: null,
      certificate: null,
      type: null
    },
    {
      icon: GraduationCap,
      title: 'Diploma in ICT',
      subtitle: 'University of Mpumalanga',
      description: 'Comprehensive education in Information and Communication Technology with focus on software development',
      color: 'from-cartoon-indigo to-cartoon-blue',
      image: null,
      certificate: null,
      type: null
    }
  ]

  return (
    <section id="achievements" className="py-20 md:py-32 relative overflow-hidden">
      {/* Floating cartoon shapes */}
      <div className="cartoon-shape"></div>
      <div className="cartoon-shape"></div>
      <div className="cartoon-shape"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Achievements & Certifications</span>
            </h2>
            <div className="w-24 h-1 cartoon-gradient mx-auto mb-6 rounded-full"></div>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Milestones that mark the journey of growth, learning, and recognition
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <div
                  key={index}
                  className={`glass glass-hover p-6 rounded-lg text-center group cartoon-shadow border-2 border-slate-700 hover:animate-pulse-color transition-all duration-300`}
                >
                  {/* Certificate Image Preview */}
                  {achievement.image && (
                    <div className="mb-4 relative overflow-hidden rounded-lg">
                      <img 
                        src={achievement.image} 
                        alt={achievement.title}
                        className="w-full h-32 object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                  )}
                  
                  <div className={`inline-flex p-4 rounded-full bg-gradient-to-br ${achievement.color} bg-opacity-20 mb-4 group-hover:scale-110 transition-transform animate-bounce-slow`}>
                    <Icon className={`w-8 h-8 bg-gradient-to-br ${achievement.color} bg-clip-text`} style={{ WebkitTextFillColor: 'transparent' }} />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2">{achievement.title}</h3>
                  <p className={`text-sm font-medium mb-3 bg-gradient-to-r ${achievement.color} bg-clip-text`} style={{ WebkitTextFillColor: 'transparent' }}>{achievement.subtitle}</p>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">{achievement.description}</p>
                  
                  {/* Certificate Actions */}
                  {achievement.certificate && (
                    <div className="flex justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {achievement.type === 'image' ? (
                        <button
                          onClick={() => setSelectedImage(achievement.image)}
                          className="px-3 py-1 bg-cartoon-blue/20 text-cartoon-blue rounded-full text-xs hover:bg-cartoon-blue/30 transition-colors flex items-center space-x-1"
                        >
                          <Eye className="w-3 h-3" />
                          <span>View</span>
                        </button>
                      ) : (
                        <a
                          href={achievement.certificate}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 bg-cartoon-green/20 text-cartoon-green rounded-full text-xs hover:bg-cartoon-green/30 transition-colors flex items-center space-x-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>View PDF</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-full">
            <img 
              src={selectedImage} 
              alt="Certificate"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Achievements

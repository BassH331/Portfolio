import React from 'react'
import { Quote, Star } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Dr. Sarah Johnson",
      role: "Research Supervisor, Environmental Sciences",
      company: "University of Mpumalanga",
      content: "Babongile's work on the Earth API has been instrumental in our climate research. His ability to translate complex environmental data into accessible formats is remarkable.",
      rating: 5,
      avatar: null
    },
    {
      name: "Marcus Chen",
      role: "Lead Developer",
      company: "IBM Z Datathon Team",
      content: "Working with Babongile during the IBM Z Datathon was exceptional. His data analysis skills and innovative problem-solving approach led our team to victory.",
      rating: 5,
      avatar: null
    },
    {
      name: "Prof. Michael Dlamini",
      role: "ICT Department Head",
      company: "University of Mpumalanga",
      content: "As both a student and tutor, Babongile demonstrated exceptional technical skills and leadership. His mentoring of first-year students in Java and Python was outstanding.",
      rating: 5,
      avatar: null
    },
    {
      name: "Jennifer Makoma",
      role: "Business Owner",
      company: "Mancinza Upholstery",
      content: "The website Babongile created for our upholstery business transformed our client engagement. We've seen a 150% increase in inquiries since launch.",
      rating: 5,
      avatar: null
    }
  ]

  return (
    <section id="testimonials" className="section-padding bg-darker/30 relative overflow-hidden">
      {/* Floating cartoon shapes */}
      <div className="cartoon-shape"></div>
      <div className="cartoon-shape"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 professional-heading">
              <span className="gradient-text">Client Testimonials</span>
            </h2>
            <div className="w-24 h-1 cartoon-gradient mx-auto mb-6 rounded-full"></div>
            <p className="text-slate-400 max-w-2xl mx-auto professional-body">
              What colleagues, supervisors, and clients say about working with me
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="glass-professional p-6 rounded-lg group hover:animate-pulse-color transition-all duration-300"
              >
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-4">
                  <Quote className="w-8 h-8 text-cartoon-blue opacity-50" />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-cartoon-yellow fill-current" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Content */}
                <p className="text-slate-300 mb-6 leading-relaxed professional-body italic">
                  "{testimonial.content}"
                </p>

                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cartoon-blue to-cartoon-purple rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold professional-subheading">{testimonial.name}</h4>
                    <p className="text-cartoon-blue text-sm professional-caption">{testimonial.role}</p>
                    <p className="text-slate-400 text-xs">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <p className="text-slate-400 mb-6 professional-body">
              Ready to work together on your next project?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-3 cartoon-gradient text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 cartoon-shadow"
            >
              Let's Collaborate
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

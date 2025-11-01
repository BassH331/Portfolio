import React from 'react'
import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-darker/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Let's Connect</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
            <p className="text-xl text-slate-400 italic">
              "Let's build something that matters."
            </p>
          </div>

          {/* Contact Content */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="glass p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
                
                <div className="space-y-4">
                  <a
                    href="mailto:222147008@ump.ac.za"
                    className="flex items-center space-x-4 text-slate-300 hover:text-primary transition-colors group"
                  >
                    <div className="p-3 glass rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Email</p>
                      <p className="font-medium">222147008@ump.ac.za</p>
                    </div>
                  </a>

                  <a
                    href="https://github.com/BassH331"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 text-slate-300 hover:text-primary transition-colors group"
                  >
                    <div className="p-3 glass rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Github className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">GitHub</p>
                      <p className="font-medium">@BassH331</p>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/babongile-ncube-262168325/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 text-slate-300 hover:text-primary transition-colors group"
                  >
                    <div className="p-3 glass rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Linkedin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">LinkedIn</p>
                      <p className="font-medium">Babongile Ncube</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="glass p-6 rounded-lg">
                <p className="text-slate-300 leading-relaxed">
                  Open to collaborations, freelance opportunities, and conversations 
                  about technology, systems thinking, and building meaningful digital experiences.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
                    placeholder="222147008@ump.ac.za"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary hover:bg-secondary text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary/50 flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center">
            <p className="text-slate-500">
              © 2025 Babongile Ncube — Bassline. Built with React & Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

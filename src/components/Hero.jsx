import React from 'react'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cartoon-blue/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cartoon-pink/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-cartoon-yellow/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-cartoon-green/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Greeting */}
          <div className="mb-6 inline-block">
            <span className="cartoon-gradient text-white font-mono text-sm md:text-base px-4 py-2 rounded-full animate-wiggle">
              &lt;Hello World /&gt;
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Babongile Ncube</span>
          </h1>

          {/* Value Proposition */}
          <div className="text-xl md:text-2xl lg:text-3xl font-light text-slate-300 mb-6 space-y-2 professional-subheading">
            <p>Full-Stack Developer & Data Engineer</p>
            <p className="text-primary">Specializing in Scalable Solutions & Agricultural Technology</p>
          </div>

          {/* Professional Summary */}
          <p className="text-base md:text-lg text-slate-400 mb-8 max-w-3xl mx-auto professional-body">
            IBM Z Datathon 2025 Winner with expertise in React, Node.js, and environmental data systems. 
            Proven track record of delivering impactful solutions for education, agriculture, and business sectors.
          </p>

          {/* Key Achievements */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm">
            <div className="flex items-center space-x-2 text-mature-gold">
              <span className="w-2 h-2 bg-mature-gold rounded-full"></span>
              <span>IBM Datathon Winner 2025</span>
            </div>
            <div className="flex items-center space-x-2 text-mature-sage">
              <span className="w-2 h-2 bg-mature-sage rounded-full"></span>
              <span>6+ Real-World Projects</span>
            </div>
            <div className="flex items-center space-x-2 text-mature-bronze">
              <span className="w-2 h-2 bg-mature-bronze rounded-full"></span>
              <span>Full-Stack Expertise</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              href="#projects"
              className="px-8 py-4 cartoon-gradient text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 cartoon-shadow w-full sm:w-auto animate-pulse-color"
            >
              View Projects
            </a>
            <a
              href="#about"
              className="px-8 py-4 glass glass-hover text-white font-semibold rounded-lg w-full sm:w-auto border-2 border-cartoon-cyan/30 bg-cartoon-cyan/10"
            >
              Read My Story
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/BassH331"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-mature-sage transition-colors transform hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/babongile-ncube-262168325/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-mature-gold transition-colors transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:222147008@ump.ac.za"
              className="text-slate-400 hover:text-mature-bronze transition-colors transform hover:scale-110"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-mature-gold animate-rainbow" />
      </div>
    </section>
  )
}

export default Hero

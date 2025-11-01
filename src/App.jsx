import React, { useState, useEffect } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Philosophy from './components/Philosophy'
import Achievements from './components/Achievements'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import CartoonElements from './components/CartoonElements'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen animated-bg">
      <CartoonElements />
      <Navigation scrolled={scrolled} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Philosophy />
      <Achievements />
      <Testimonials />
      <Contact />
    </div>
  )
}

export default App

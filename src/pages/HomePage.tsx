import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Skills } from '../sections/Skills'
import { Projects } from '../sections/Projects'
import { Education } from '../sections/Education'
import { Journey } from '../sections/Journey'
import { Community } from '../sections/Community'
import { TerminalSection } from '../sections/TerminalSection'
import { Contact } from '../sections/Contact'
import { scrollToSection } from '../lib/sections'

export function HomePage() {
  const location = useLocation()

  // Arriving from a project page with "go to section X"
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (target) requestAnimationFrame(() => setTimeout(() => scrollToSection(target), 60))
  }, [location.state])

  useEffect(() => { document.title = 'Nigam Siddiqui | Computer Science Student & AI/ML Enthusiast' }, [])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Journey />
      <Community />
      <TerminalSection />
      <Contact />
    </>
  )
}

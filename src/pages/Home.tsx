import { useState, useEffect, useRef } from 'react'
import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { FieldsSection } from '@/components/sections/FieldsSection'
import { FoundersSection } from '@/components/sections/FoundersSection'
import { InnovationSection } from '@/components/sections/InnovationSection'
import { Footer } from '@/components/sections/Footer'
import { SideNav } from '@/components/nav/SideNav'

export function Home() {
  const [showNavBrief, setShowNavBrief] = useState(false)
  const [inHero, setInHero] = useState(true)
  const aboutRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const aboutEl = document.getElementById('about')
    if (!aboutEl) return

    const heroObserver = new IntersectionObserver(
      ([entry]) => setInHero(entry.isIntersecting),
      { threshold: 0.5 }
    )
    const heroEl = document.getElementById('hero')
    if (heroEl) heroObserver.observe(heroEl)

    const aboutObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowNavBrief(true)
        }
      },
      { threshold: 0.3 }
    )
    aboutObserver.observe(aboutEl)

    return () => {
      heroObserver.disconnect()
      aboutObserver.disconnect()
    }
  }, [])

  return (
    <div ref={aboutRef}>
      {!inHero && <SideNav showBrief={showNavBrief} />}
      <HeroSection />
      <AboutSection />
      <FieldsSection />
      <FoundersSection />
      <InnovationSection />
      <Footer />
    </div>
  )
}

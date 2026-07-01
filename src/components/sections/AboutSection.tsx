import { useEffect, useRef } from 'react'
import { animate, onScroll } from 'animejs'
import { useLanguage } from '@/context/LanguageContext'

export function AboutSection() {
  const { t, dir } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const revealAnim = animate('.about-reveal', {
      opacity: [0, 1],
      translateY: [40, 0],
      duration: 1000,
      ease: 'outExpo',
      autoplay: onScroll({ target: '.about-reveal' }),
    })

    return () => { revealAnim.revert() }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen section-padding py-32"
    >
      <div className="max-w-6xl mx-auto">
        <span className="about-reveal text-xs tracking-[0.3em] uppercase text-gold font-medium">
          {t.about.label}
        </span>
        <h2
          className="about-reveal text-4xl md:text-5xl font-semibold mt-4 mb-12 max-w-3xl"
          dir={dir}
        >
          {t.about.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <p className="about-reveal text-muted-foreground leading-relaxed text-lg" dir={dir}>
              {t.about.p1}
            </p>
            <p className="about-reveal text-muted-foreground leading-relaxed" dir={dir}>
              {t.about.p2}
            </p>
          </div>
          <div className="about-reveal relative">
            <div className="premium-card p-8 h-full flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-full max-w-xs opacity-20">
                <polygon
                  points="100,10 190,75 155,185 45,185 10,75"
                  fill="none"
                  stroke="#C9A962"
                  strokeWidth="0.5"
                />
                <polygon
                  points="100,40 160,85 140,155 60,155 40,85"
                  fill="none"
                  stroke="#C9A962"
                  strokeWidth="0.5"
                />
                <circle cx="100" cy="100" r="30" fill="none" stroke="#C9A962" strokeWidth="0.5" />
              </svg>
            </div>
          </div>
        </div>

        <p className="about-reveal text-muted-foreground leading-relaxed mb-16 max-w-4xl" dir={dir}>
          {t.about.p3}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {t.about.stats.map((stat, i) => (
            <div key={i} className="about-reveal premium-card p-6 text-center">
              <div
                className="about-stat text-3xl md:text-4xl font-bold text-gold-gradient"
                data-value={stat.value.replace(/[^0-9.]/g, '') || stat.value}
              >
                {stat.value}
              </div>
              <p className="text-sm text-muted-foreground mt-2" dir={dir}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

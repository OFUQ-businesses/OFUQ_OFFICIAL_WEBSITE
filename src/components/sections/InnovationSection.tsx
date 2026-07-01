import { useEffect, useRef } from 'react'
import { animate, onScroll, stagger } from 'animejs'
import { Lightbulb, Rocket, Globe } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

const ICONS = [Lightbulb, Rocket, Globe]

export function InnovationSection() {
  const { t, dir } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const innovationAnim = animate('.innovation-card', {
      opacity: [0, 1],
      scale: [0.95, 1],
      duration: 800,
      delay: stagger(150),
      ease: 'outExpo',
      autoplay: onScroll({ target: '.innovation-card' }),
    })

    return () => { innovationAnim.revert() }
  }, [])

  return (
    <section ref={sectionRef} id="innovation" className="section-padding py-32 geometric-pattern">
      <div className="max-w-6xl mx-auto">
        <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
          {t.innovation.label}
        </span>
        <h2 className="text-4xl md:text-5xl font-semibold mt-4 mb-4" dir={dir}>
          {t.innovation.title}
        </h2>
        <p className="text-muted-foreground mb-16 max-w-2xl" dir={dir}>
          {t.innovation.subtitle}
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {t.innovation.items.map((item, i) => {
            const Icon = ICONS[i]
            return (
              <div key={i} className="innovation-card premium-card p-8 opacity-0 group hover:border-gold/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold mb-3" dir={dir}>{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed" dir={dir}>{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import { animate, createTimeline } from 'animejs'
import { ArrowRight } from 'lucide-react'
import { AnimatedLogo } from '@/components/logo/AnimatedLogo'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/context/LanguageContext'

export function HeroSection() {
  const { t, dir } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const tl = createTimeline({ defaults: { ease: 'outExpo' } })

    tl.add('.hero-title', { opacity: [0, 1], translateY: [30, 0], duration: 1200, delay: 800 })
    tl.add('.hero-subtitle', { opacity: [0, 1], translateY: [20, 0], duration: 1000 }, '-=800')
    tl.add('.hero-cta', { opacity: [0, 1], translateY: [15, 0], duration: 800, delay: (_el: Element, i: number) => i * 100 }, '-=600')

    const floatAnim = animate('.hero-orb', {
      translateY: [-8, 8],
      duration: 4000,
      alternate: true,
      loop: true,
      ease: 'inOutSine',
    })

    return () => {
      tl.pause()
      floatAnim.pause()
      void 0
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center section-padding geometric-pattern overflow-hidden"
    >
      <div className="hero-orb absolute top-20 inset-e-20 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
      <div className="hero-orb absolute bottom-32 inset-s-16 w-48 h-48 rounded-full bg-gold/3 blur-2xl" style={{ animationDelay: '1s' }} />

      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A962' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <AnimatedLogo size="hero" showSubtitle showTagline className="mb-12" />

      <div className="text-center max-w-3xl mx-auto space-y-6">
        <h1
          className="hero-title text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight opacity-0"
          dir={dir}
        >
          <span className="text-gold-gradient">{t.hero.title}</span>
        </h1>
        <p className="hero-subtitle text-lg md:text-xl text-muted-foreground font-light opacity-0" dir={dir}>
          {t.hero.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button variant="gold" size="lg" className="hero-cta opacity-0" asChild>
            <a href="#about">
              {t.hero.cta1}
              <ArrowRight size={16} className={dir === 'rtl' ? 'rotate-180' : ''} />
            </a>
          </Button>
          <Button variant="outline" size="lg" className="hero-cta opacity-0" asChild>
            <a href="#fields">{t.hero.cta2}</a>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-linear-to-b from-gold/40 to-transparent animate-pulse" />
      </div>
    </section>
  )
}

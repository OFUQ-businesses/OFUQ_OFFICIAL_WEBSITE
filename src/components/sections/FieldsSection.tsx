import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { animate, onScroll, stagger } from 'animejs'
import { ArrowUpRight } from 'lucide-react'
import { getLucideIcon } from '@/lib/icons'
import { workFields } from '@/data/fields'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function FieldsSection() {
  const { t, language, dir } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  function moveTop() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
  }

  useEffect(() => {
    const fieldAnim = animate('.field-card', {
      opacity: [0, 1],
      translateY: [60, 0],
      duration: 800,
      delay: stagger(80),
      ease: 'outExpo',
      autoplay: onScroll({ target: '.field-card' }),
    })

    return () => { fieldAnim.revert() }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="fields"
      className="relative section-padding"
      style={{ minHeight: `${workFields.length * 55}vh` }}
    >
      <div className="sticky top-0 py-4 bg-background/80 backdrop-blur-sm z-10 mb-8">
        <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
          {t.fields.label}
        </span>
        <h2 className="text-4xl md:text-5xl font-semibold mt-2" dir={dir}>
          {t.fields.title}
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl" dir={dir}>
          {t.fields.subtitle}
        </p>
      </div>

      <div className="space-y-0">
        {workFields.map((field, index) => {
          const IconComponent = getLucideIcon(field.theme.icon)
          const name = language === 'ar' ? field.nameAr : field.nameEn
          const tagline = language === 'ar' ? field.taglineAr : field.taglineEn

          return (
            <div
              key={field.id}
              className="field-card min-h-[50vh] flex items-center py-16 opacity-0"
            >
              <Link
                to={`/fields/${field.slug}`}
                onClick={moveTop}
                className={cn(
                  'group w-full premium-card p-8 md:p-12 transition-all duration-500 hover:shadow-lg hover:border-gold/20',
                  `bg-linear-to-br ${field.theme.gradient}`
                )}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="flex items-start gap-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 border border-border/40 bg-card/60"
                      style={{ color: field.theme.accent }}
                    >
                      <IconComponent size={28} style={{ color: field.theme.accent }} />
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground tracking-widest">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-semibold mt-1 group-hover:text-gold transition-colors" dir={dir}>
                        {name}
                      </h3>
                      <p className="text-muted-foreground mt-2 max-w-xl" dir={dir}>
                        {tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm font-medium text-gold opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    {t.fields.explore}
                    <ArrowUpRight size={16} className={dir === 'rtl' ? 'rotate-180' : ''} />
                  </div>
                </div>

                <FieldPattern pattern={field.theme.pattern} accent={field.theme.accent} />
              </Link>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function FieldPattern({ pattern, accent }: { pattern: string; accent: string }) {
  const patterns: Record<string, React.ReactNode> = {
    circuit: (
      <svg className="absolute bottom-4 end-4 w-32 h-32 opacity-10" viewBox="0 0 100 100">
        <path d="M10 50 H40 V20 H70 V50 H90" fill="none" stroke={accent} strokeWidth="1" />
        <circle cx="40" cy="50" r="3" fill={accent} />
        <circle cx="70" cy="20" r="3" fill={accent} />
      </svg>
    ),
    hexagon: (
      <svg className="absolute bottom-4 end-4 w-32 h-32 opacity-10" viewBox="0 0 100 100">
        <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="none" stroke={accent} strokeWidth="1" />
      </svg>
    ),
    waves: (
      <svg className="absolute bottom-0 end-0 w-48 h-24 opacity-10" viewBox="0 0 200 50">
        <path d="M0 25 Q50 0 100 25 T200 25" fill="none" stroke={accent} strokeWidth="1.5" />
        <path d="M0 35 Q50 10 100 35 T200 35" fill="none" stroke={accent} strokeWidth="1" />
      </svg>
    ),
    orbit: (
      <svg className="absolute bottom-4 end-4 w-32 h-32 opacity-10" viewBox="0 0 100 100">
        <ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke={accent} strokeWidth="1" transform="rotate(-30 50 50)" />
        <circle cx="75" cy="35" r="4" fill={accent} />
      </svg>
    ),
    grid: (
      <div className="absolute bottom-4 end-4 w-32 h-32 opacity-10 grid grid-cols-4 gap-1">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="border border-current" style={{ color: accent }} />
        ))}
      </div>
    ),
  }

  return (
    <div className="relative mt-4 h-8">
      {patterns[pattern] || patterns.grid}
    </div>
  )
}

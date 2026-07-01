import { useEffect, useRef } from 'react'
import { animate, onScroll } from 'animejs'
import { founders } from '@/data/founders'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function FoundersSection() {
  const { t, language, dir } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)

  const ceo = founders.find((f) => f.isCEO)!
  const others = founders.filter((f) => !f.isCEO)
  const ordered = [ceo,others[0],others[1],others[2]]

  useEffect(() => {
    const founderAnim = animate('.founder-card', {
      opacity: [0, 1],
      translateY: [50, 0],
      duration: 1000,
      ease: 'outExpo',
      autoplay: onScroll({ target: '.founder-card' }),
    })

    return () => { founderAnim.revert() }
  }, [])

  return (
    <section ref={sectionRef} id="founders" className="section-padding py-32">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
          {t.founders.label}
        </span>
        <h2 className="text-4xl md:text-5xl font-semibold mt-4" dir={dir}>
          {t.founders.title}
        </h2>
        <p className="text-muted-foreground mt-4" dir={dir}>
          {t.founders.subtitle}
        </p>
      </div>

      <div className="mx-auto flex flex-col gap-8 items-center">
        {ordered.map((founder) => {
          const name = language === 'ar' ? founder.nameAr : founder.nameEn
          const role = language === 'ar' ? founder.roleAr : founder.roleEn
          const bio = language === 'ar' ? founder.bioAr : founder.bioEn

          return (
            <div
              key={founder.id}
              className={cn(
                'founder-card mb-40 mx-auto text-center opacity-0 transition-transform duration-500 w-120',
                founder.isCEO ? 'md:-translate-y-8 md:scale-105 md:w-150' : 'md:ml-150 mb-0',
                founder.id == "3" && 'md:ml-0 md:mr-150 my-40'
              )}
            >
              <img src={founder.img} alt={name} />
              {/* <div
                className={cn(
                  'mx-auto rounded-2xl flex items-center justify-center font-semibold text-gold bg-linear-to-br from-gold/10 to-gold/5 border border-gold/20',
                  founder.isCEO ? 'w-40 h-48 text-4xl' : 'w-32 h-40 text-2xl'
                )}
              >
                {founder.initials}
              </div> */}
              <h3 className={cn('font-semibold mt-6', founder.isCEO ? 'text-2xl' : 'text-xl')} dir={dir}>
                {name}
              </h3>
              <p className="text-sm text-gold mt-1" dir={dir}>{role}</p>
              <p className="text-sm text-muted-foreground mt-4 leading-relaxed px-4" dir={dir}>
                {bio}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

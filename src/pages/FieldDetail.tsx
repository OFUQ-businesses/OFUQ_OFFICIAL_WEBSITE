import { useEffect, useRef } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { createTimeline } from 'animejs'
import { ArrowLeft, Users, Star } from 'lucide-react'
import { getLucideIcon } from '@/lib/icons'
import { getFieldBySlug } from '@/data/fields'
import { useLanguage } from '@/context/LanguageContext'
import { Footer } from '@/components/sections/Footer'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function FieldDetail() {
  const { slug } = useParams<{ slug: string }>()
  const field = slug ? getFieldBySlug(slug) : undefined
  const { t, language, dir } = useLanguage()
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return
    const tl = createTimeline({ defaults: { ease: 'outExpo' } })
    tl.add('.field-hero-content', { opacity: [0, 1], translateY: [30, 0], duration: 1000 })
    tl.add('.field-section', { opacity: [0, 1], translateY: [20, 0], duration: 800, delay: (_el: Element, i: number) => i * 100 }, '-=500')
    return () => { tl.pause() }
  }, [slug])

  if (!field) return <Navigate to="/" replace />

  const IconComponent = getLucideIcon(field.theme.icon)
  const name = language === 'ar' ? field.nameAr : field.nameEn
  const tagline = language === 'ar' ? field.taglineAr : field.taglineEn
  const description = language === 'ar' ? field.descriptionAr : field.descriptionEn
  const leader = language === 'ar' ? field.leaderAr : field.leaderEn
  const leaderRole = language === 'ar' ? field.leaderRoleAr : field.leaderRoleEn
  const special = language === 'ar' ? field.specialAr : field.specialEn

  return (
    <div className="min-h-screen">
      <div
        ref={heroRef}
        className={cn(
          'relative min-h-[60vh] flex items-end section-padding pb-16 pt-32',
          `bg-gradient-to-br ${field.theme.gradient}`
        )}
      >
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="field-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke={field.theme.accent} strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#field-grid)" />
          </svg>
        </div>

        <div className="field-hero-content relative z-10 max-w-4xl opacity-0">
          <Link to="/#fields" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold mb-8 transition-colors">
            <ArrowLeft size={16} className={dir === 'rtl' ? 'rotate-180' : ''} />
            {t.fieldDetail.back}
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center bg-card/80 border border-border/40"
              style={{ color: field.theme.accent }}
            >
              <IconComponent size={28} />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold" dir={dir}>{name}</h1>
              <p className="text-muted-foreground mt-2" dir={dir}>{tagline}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-padding py-20 max-w-4xl mx-auto space-y-16">
        <section className="field-section opacity-0">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2" dir={dir}>
            <Star size={20} className="text-gold" />
            {t.fieldDetail.about}
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg" dir={dir}>{description}</p>
        </section>

        <section className="field-section opacity-0 premium-card p-8">
          <h2 className="text-xl font-semibold mb-6" dir={dir}>{t.fieldDetail.leadership}</h2>
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center text-2xl font-semibold text-gold">
              {leader.split(' ').map((w) => w[0]).join('').slice(0, 2)}
            </div>
            <div>
              <h3 className="text-lg font-semibold" dir={dir}>{leader}</h3>
              <p className="text-gold text-sm" dir={dir}>{leaderRole}</p>
            </div>
          </div>
        </section>

        <section className="field-section opacity-0">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2" dir={dir}>
            <Users size={20} className="text-gold" />
            {t.fieldDetail.team}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {field.team.map((member, i) => (
              <div key={i} className="premium-card p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-sm font-medium text-gold">
                  {(language === 'ar' ? member.nameAr : member.name).split(' ').map((w) => w[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p className="font-medium" dir={dir}>{language === 'ar' ? member.nameAr : member.name}</p>
                  <p className="text-sm text-muted-foreground" dir={dir}>{language === 'ar' ? member.roleAr : member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="field-section opacity-0 premium-card p-8 border-gold/20">
          <h2 className="text-xl font-semibold mb-4 text-gold" dir={dir}>{t.fieldDetail.special}</h2>
          <p className="text-muted-foreground leading-relaxed" dir={dir}>{special}</p>
        </section>

        <div className="text-center pt-8">
          <Button variant="gold" asChild>
            <Link to="/#fields">{t.fieldDetail.back}</Link>
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  )
}

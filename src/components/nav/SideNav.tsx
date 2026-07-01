import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'
import { animate } from 'animejs'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'
import { useAuth } from '@/context/AuthContext'

interface SideNavProps {
  showBrief?: boolean
}

const NAV_ITEMS = [
  { key: 'about' as const, href: '#about' },
  { key: 'fields' as const, href: '#fields' },
  { key: 'founders' as const, href: '#founders' },
  { key: 'innovation' as const, href: '#innovation' },
  { key: 'account' as const, href: '/account', isRoute: true },
]

export function SideNav({ showBrief = false }: SideNavProps) {
  const { t, language, toggleLanguage, dir } = useLanguage()
  const { user } = useAuth()
  const location = useLocation()
  const [hovered, setHovered] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const arrowRef = useRef<HTMLButtonElement>(null)

  const isHome = location.pathname === '/'
  const isRtl = dir === 'rtl'
  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight

  useEffect(() => {
    if (arrowRef.current && navRef.current) {
      animate(navRef.current, {
        opacity: hovered ? 1 : 0,
        translateX: hovered ? 0 : (isRtl ? -20 : 20),
        duration: 700,
        ease: 'outExpo',
      })
      animate(arrowRef.current, {
        translateX: hovered ? 0 : (isRtl ? -120 : 150),
        duration: 700,
        ease: 'outExpo'
      })
    }
    if (arrowRef.current?.firstChild) {
      animate(arrowRef.current.firstChild as HTMLElement, {
        rotate: hovered ? 0 : (isRtl ? -180 : 180),
        duration: 500,
        ease: 'inOutQuad',
      })
    }
  }, [hovered, isRtl])

  if (!isHome && location.pathname.startsWith('/fields')) return null

  const sideClass = isRtl ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
  const roundedClass = isRtl ? 'rounded-r-full rounded-l-none' : 'rounded-l-full rounded-r-none'
  const langLabel = language === 'ar' ? 'EN' : 'عربي'

  const renderNavContent = () => (
    <>
      {NAV_ITEMS.map((item) => {
        const label = t.nav[item.key]
        const content = (
          <span
            className="text-sm font-medium tracking-wide hover:text-gold transition-colors whitespace-nowrap px-3 py-2 block"
            style={{ unicodeBidi: 'plaintext' }}
            dir={dir}
          >
            {label}
          </span>
        )

        if (item.isRoute) {
          return (
            <Link key={item.key} to={user ? '/account' : '/login'} onClick={() => {
              setHovered(false)
              setMobileMenuOpen(false)
            }}>
              {content}
            </Link>
          )
        }

        return (
          <a key={item.key} href={item.href} onClick={() => {
            setHovered(false)
            setMobileMenuOpen(false)
          }}>
            {content}
          </a>
        )
      })}

      <button
        onClick={() => {
          toggleLanguage()
          setMobileMenuOpen(false)
        }}
        className="mt-2 mx-3 py-2 text-xs font-semibold tracking-widest text-gold border border-gold/30 rounded-full hover:bg-gold/5 transition-colors"
        style={{ unicodeBidi: 'plaintext' }}
        dir={dir}
      >
        {langLabel}
      </button>
    </>
  )

  return (
    <>
      {/* Desktop Side Navigation - Hidden on mobile */}
      <div
        className={cn('fixed top-1/2 -translate-y-1/2 z-50 items-center gap-0 safe-area-left safe-area-right hidden sm:flex', sideClass)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <button
          className={cn(
            'h-10 w-10 border border-border/60 bg-card/90 backdrop-blur-xl shadow-lg flex items-center justify-center text-gold transition-colors order-1',
            roundedClass
          )}
          aria-label="Toggle navigation"
          ref={arrowRef}
        >
          <ChevronIcon size={18} />
        </button>
        <nav
          ref={navRef}
          className={cn(
            'flex flex-col gap-1 p-3 rounded-2xl border border-border/60 bg-card/90 backdrop-blur-xl shadow-lg',
            'order-2',
            !showBrief && 'pointer-events-none opacity-0'
          )}
          aria-hidden={!showBrief as any}
          dir={dir}
        >
          {renderNavContent()}
        </nav>
      </div>

      {/* Mobile Hamburger Menu - Visible only on mobile */}
      <div className={cn('fixed top-4 z-50 sm:hidden', isRtl ? 'left-4' : 'right-4')}>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="h-10 w-10 border border-border/60 bg-card/90 backdrop-blur-xl shadow-lg flex items-center justify-center text-gold hover:bg-card transition-colors rounded-lg"
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 sm:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Panel */}
      <nav
        className={cn(
          'fixed top-16 z-40 sm:hidden border border-border/60 bg-card/95 backdrop-blur-xl shadow-xl rounded-2xl',
          'transition-all duration-300 ease-out',
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible',
          isRtl ? 'left-4 right-auto' : 'right-4 left-auto',
          'w-max max-w-xs'
        )}
        dir={dir}
      >
        <div className="flex flex-col gap-1 p-3">
          {renderNavContent()}
        </div>
      </nav>
    </>
  )
}

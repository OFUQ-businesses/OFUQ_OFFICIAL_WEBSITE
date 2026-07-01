import { Link } from 'react-router-dom'
import { Share2, Globe, Mail, MapPin } from 'lucide-react'
import { AnimatedLogo } from '@/components/logo/AnimatedLogo'
import { useLanguage } from '@/context/LanguageContext'

export function Footer() {
  const { t, dir } = useLanguage()

  return (
    <footer className="border-t border-border bg-muted/30 section-padding py-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <AnimatedLogo size="sm" showSubtitle={false} interactive={false} />
            <p className="text-sm text-muted-foreground mt-4" dir={dir}>
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">{t.footer.info}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-gold transition-colors">{t.nav.about}</a></li>
              <li><a href="#fields" className="hover:text-gold transition-colors">{t.nav.fields}</a></li>
              <li><a href="#founders" className="hover:text-gold transition-colors">{t.nav.founders}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">{t.footer.links}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#innovation" className="hover:text-gold transition-colors">{t.nav.innovation}</a></li>
              <li><Link to="/account" className="hover:text-gold transition-colors">{t.nav.account}</Link></li>
              <li><span className="hover:text-gold transition-colors cursor-pointer">{t.footer.privacy}</span></li>
              <li><span className="hover:text-gold transition-colors cursor-pointer">{t.footer.terms}</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">{t.footer.contact}</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-gold shrink-0" />
                <span dir={dir}>Cairo  ·  Fayoum</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-gold shrink-0" />
                <span>ofuq.businesses@gmail.com</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-6">
              {[Share2, Globe, Mail].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-colors"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} OFUQ · أفق. {t.footer.rights}</span>
          <span className="text-gold/60 tracking-widest">PRECISION GATEWAY</span>
        </div>
      </div>
    </footer>
  )
}

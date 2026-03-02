import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'

export default function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')
  const locale = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-garden-900 text-warm-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl text-terracotta-300 font-bold">Boa Gente</p>
            <p className="text-sand-400 text-xs tracking-widest uppercase mb-3">Lodge & Zombie Cucumber</p>
            <p className="text-sand-300 text-sm leading-relaxed">{t('tagline')}</p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-sand-400 text-xs uppercase tracking-wider mb-4 font-sans">{t('quickLinks')}</p>
            <nav className="flex flex-col gap-2">
              {[
                { href: `/${locale}`, label: tNav('home') },
                { href: `/${locale}/rooms`, label: tNav('rooms') },
                { href: `/${locale}/restaurant`, label: tNav('restaurant') },
                { href: `/${locale}/gallery`, label: tNav('gallery') },
                { href: `/${locale}/contact`, label: tNav('contact') },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sand-300 hover:text-warm-white text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sand-400 text-xs uppercase tracking-wider mb-4 font-sans">{t('contact')}</p>
            <address className="not-italic flex flex-col gap-2 text-sm text-sand-300">
              <span>Mozambique</span>
              <a href="mailto:info@boagentelodge.com" className="hover:text-warm-white transition-colors">
                info@boagentelodge.com
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-garden-700 mt-8 pt-6 text-center text-sand-500 text-xs">
          © {year} Boa Gente Lodge. {t('rights')}
        </div>
      </div>
    </footer>
  )
}

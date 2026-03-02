'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const [menuOpen, setMenuOpen] = useState(false)

  const otherLocale = locale === 'en' ? 'pt' : 'en'

  const links = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/rooms`, label: t('rooms') },
    { href: `/${locale}/restaurant`, label: t('restaurant') },
    { href: `/${locale}/gallery`, label: t('gallery') },
    { href: `/${locale}/contact`, label: t('contact') },
  ]

  return (
    <header className="bg-warm-white border-b border-sand-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex flex-col leading-tight">
            <span className="font-serif text-xl text-terracotta-700 font-bold tracking-wide">
              Boa Gente
            </span>
            <span className="text-xs text-sand-600 tracking-widest uppercase">
              Lodge
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-warm-foreground hover:text-terracotta-600 transition-colors font-sans"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: locale + book button */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href={`/${otherLocale}`}
              className="text-xs text-sand-600 hover:text-terracotta-600 uppercase tracking-wider font-sans"
            >
              {otherLocale === 'en' ? 'EN' : 'PT'}
            </Link>
            <Link
              href={`/${locale}/book`}
              className="bg-terracotta-600 hover:bg-terracotta-700 text-white text-sm font-sans px-4 py-2 rounded transition-colors"
            >
              {t('bookNow')}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-sand-700"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-warm-white border-t border-sand-200 px-4 pb-4">
          <nav className="flex flex-col gap-3 pt-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-warm-foreground hover:text-terracotta-600 transition-colors py-1"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-2 border-t border-sand-200">
              <Link
                href={`/${otherLocale}`}
                className="text-xs text-sand-600 uppercase tracking-wider"
              >
                {otherLocale === 'en' ? 'EN' : 'PT'}
              </Link>
              <Link
                href={`/${locale}/book`}
                className="bg-terracotta-600 hover:bg-terracotta-700 text-white text-sm px-4 py-2 rounded transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {t('bookNow')}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

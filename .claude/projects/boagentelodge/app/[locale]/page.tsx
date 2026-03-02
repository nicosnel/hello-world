import { useTranslations } from 'next-intl'
import Link from 'next/link'
import Image from 'next/image'
import { getLocale } from 'next-intl/server'
import { Leaf, Sailboat, Coffee, Wifi, ParkingSquare, Plane } from 'lucide-react'
import Testimonials from '@/components/ui/Testimonials'

export default async function HomePage() {
  const locale = await getLocale()

  return <HomeContent locale={locale} />
}

// Client-friendly inner component using useTranslations
function HomeContent({ locale }: { locale: string }) {
  const t = useTranslations('home')

  const amenities = [
    {
      icon: Leaf,
      title: 'Garden and Pool',
      description: 'After a day well spent at the beach or on the islands, come and relax in our beautiful garden or by the pool, well sheltered from the wind. You will find hibiscus, coconut trees and baobabs.',
    },
    {
      icon: Sailboat,
      title: 'Activities Planning',
      description: 'Vilankulo offers a wide range of activities to spend your day as you please. We will help you organizing your stay and plan any activities or daily trip you would like to do.',
    },
    {
      icon: Coffee,
      title: 'Breakfast',
      description: 'Start the day with one of our delicious breakfast menus: the Sporty, the English or the continental. They all include a coffee of your choice and a fresh juice.',
    },
    {
      icon: Wifi,
      title: 'Free WiFi',
      description: 'Free WiFi is available in most parts of the premises so you can always be connected with your friends and family to share your day.',
    },
    {
      icon: ParkingSquare,
      title: 'Free Parking',
      description: 'The lodge offers a secured and free parking on the premises with a 24/7 guard on site.',
    },
    {
      icon: Plane,
      title: 'Shuttle to Airport',
      description: 'Vilankulo is connected internationally by air. If you arrive or leave by plane, our staff can pick you up and drop you off at the airport for a small fee.',
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative bg-garden-800 text-white min-h-[90vh] flex items-center">
        {/* Hero photo */}
        <Image
          src="/images/hero-pool.jpg"
          alt="Boa Gente Lodge pool and garden"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-8xl font-bold text-warm-white mb-6 leading-tight">
            Boa Gente Lodge
          </h1>
          <p className="text-amber-100 text-2xl sm:text-3xl max-w-2xl mx-auto mb-4 font-serif italic drop-shadow">
            {t('hero.tagline')}
          </p>
          <p className="text-amber-50/90 text-base max-w-md mx-auto mb-6 leading-relaxed drop-shadow">
            {t('hero.description')}
          </p>
          <p className="text-amber-100/80 text-xs uppercase tracking-widest font-sans mb-10 drop-shadow">
            Vilankulos Mozambique&nbsp;&nbsp;|&nbsp;&nbsp;Tel: +258 21 276 012 28
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${locale}/rooms`}
              className="bg-terracotta-600 hover:bg-terracotta-700 text-white px-8 py-3 rounded font-sans transition-colors text-sm font-medium"
            >
              {t('hero.cta')}
            </Link>
            <Link
              href={`/${locale}/restaurant`}
              className="border border-sand-300 hover:border-warm-white text-sand-200 hover:text-white px-8 py-3 rounded font-sans transition-colors text-sm"
            >
              {t('hero.ctaSecondary')}
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-warm-cream py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-garden-800 mb-6">
            {t('about.title')}
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            {t('about.body')}
          </p>
        </div>
      </section>

      {/* Rooms & Restaurant panels */}
      <section className="flex flex-col sm:flex-row h-[440px] sm:h-[500px]">
        {/* Chalets & Rooms */}
        <div className="relative flex-1 group overflow-hidden">
          <Image
            src="/images/chalets.png"
            alt="Our chalets and rooms"
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
            <h2 className="font-sans text-white text-xl sm:text-2xl tracking-[0.2em] uppercase font-light drop-shadow">
              Our Chalets and Rooms
            </h2>
            <Link
              href="#"
              className="bg-white/10 border border-white text-white text-xs tracking-[0.25em] uppercase font-sans px-8 py-3 hover:bg-white hover:text-stone-800 transition-colors"
            >
              Discover More
            </Link>
          </div>
        </div>

        {/* Restaurant & Bar */}
        <div className="relative flex-1 group overflow-hidden">
          <Image
            src="/images/restaurant.png"
            alt="Our restaurant and bar"
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
            <h2 className="font-sans text-white text-xl sm:text-2xl tracking-[0.2em] uppercase font-light drop-shadow">
              Our Restaurant &amp; Bar
            </h2>
            <Link
              href="#"
              className="bg-white/10 border border-white text-white text-xs tracking-[0.25em] uppercase font-sans px-8 py-3 hover:bg-white hover:text-stone-800 transition-colors"
            >
              Discover More
            </Link>
          </div>
        </div>
      </section>

      {/* Haven of peace */}
      <section className="bg-warm-cream py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl text-garden-800 mb-6">
            A Haven of Peace and Tranquility
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Boa Gente is ideally located in central Vilankulo, sheltered from the wind and offers easy access to the beach (1 minute walk). Boa Gente benefits from a cosy atmosphere: 8 bedrooms, 4 chalets and 1 self-catering cottage, surrounded by a beautiful garden, our bar and restaurant and a lovely swimming pool. The sober and elegant decoration combined with the beauty of the surroundings make this place a real haven of peace and tranquility.
          </p>
        </div>
      </section>

      {/* Amenities strip */}
      <section className="bg-white border-y border-stone-100 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10">
            {amenities.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col items-center text-center gap-3">
                <Icon size={44} strokeWidth={1} className="text-stone-700" />
                <h3 className="font-sans text-xs tracking-[0.15em] uppercase text-stone-800 font-medium leading-snug">
                  {title}
                </h3>
                <p className="text-stone-500 text-xs leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

{/* CTA banner */}
      <section className="bg-terracotta-600 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center text-white">
          <h2 className="font-serif text-3xl sm:text-4xl mb-4">
            {t('cta.title')}
          </h2>
          <p className="text-terracotta-100 text-base mb-8 leading-relaxed">
            {t('cta.description')}
          </p>
          <Link
            href={`/${locale}/book`}
            className="bg-white text-terracotta-700 hover:bg-terracotta-50 px-8 py-3 rounded font-sans font-medium transition-colors text-sm"
          >
            {t('cta.button')}
          </Link>
        </div>
      </section>
    </>
  )
}

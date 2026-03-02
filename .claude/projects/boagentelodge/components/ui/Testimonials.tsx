'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

const reviews = [
  {
    quote:
      "Boa Gente Lodge is a great hotel with an amazing restaurant. It's a hidden gem in Vilanculos! The owners are super sweet and helpful! We would definitely recommend this place!",
    author: 'Dorian',
    date: 'Jul 2022',
    source: 'google.com',
  },
  {
    quote:
      'Beautiful lodge with a stunning garden and pool. The staff went out of their way to make our stay special. Breakfast was delicious every morning. We will be back!',
    author: 'Sophie & Marc',
    date: 'Dec 2023',
    source: 'tripadvisor.com',
  },
  {
    quote:
      'Perfect location, walking distance to the beach. The chalets are charming and very comfortable. The Zombie Cucumber restaurant is excellent — fresh seafood every night.',
    author: 'James T.',
    date: 'Mar 2023',
    source: 'booking.com',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const review = reviews[current]

  return (
    <section className="relative w-full h-[260px] sm:h-[300px] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/testimonials.png"
        alt="Boa Gente Lodge garden"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white flex flex-col items-center gap-5">
        <p className="text-xs uppercase tracking-[0.25em] text-white/70 font-sans">
          What our guests say:
        </p>
        <blockquote className="font-serif text-xl sm:text-2xl italic leading-relaxed text-white">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
        <p className="text-sm text-white/70 font-sans">
          {review.author}, {review.date} ({review.source})
        </p>

        {/* Dot navigation */}
        <div className="flex gap-2 mt-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Review ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === current ? 'bg-white' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'

const SLIDES = [
  'https://alizetemizlik.com.tr/wp-content/uploads/2014/07/Alize_temizlik_240_1732x1155-1500x1000.jpg',
  'https://alizetemizlik.com.tr/wp-content/uploads/2015/03/Alize_temizlik_3_1732x1155-1500x1000.jpg',
  'https://alizetemizlik.com.tr/wp-content/uploads/2015/03/Alize_temizlik_7_1732x1155-1500x1000.jpg',
  'https://alizetemizlik.com.tr/wp-content/uploads/2015/03/Alize_temizlik_6_1732x1155-1500x1000.jpg',
  'https://alizetemizlik.com.tr/wp-content/uploads/2015/03/Alize_temizlik_4_1732x1155-1500x1000.jpg',
]

const INTERVAL_MS = 5000

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)

  const goTo = useCallback((index: number) => {
    setCurrent(index)
  }, [])

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [next])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [next, prev])

  return (
    <section className="relative w-full h-[calc(100vh-70px)] overflow-hidden mt-[70px]">
      {SLIDES.map((src, index) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: current === index ? 1 : 0 }}
        >
          <Image
            src={src}
            alt={`Alize Temizlik ${index + 1}`}
            fill
            className="object-cover object-center"
            priority={index === 0}
            sizes="100vw"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold max-w-4xl leading-tight mb-6 drop-shadow-lg">
          Firmanız için arzuladığınız tecrübe, destek ve deneyim için ALİZE
        </h1>
        <a
          href="tel:+902423110200"
          className="flex flex-col items-center gap-1 group"
        >
          <span className="text-white flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="text-2xl md:text-3xl font-bold text-white">0(242) 311 0200</span>
          </span>
          <span className="w-48 h-0.5 bg-[#2c5282] group-hover:w-56 transition-all duration-300" />
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === index
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
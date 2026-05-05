'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const SECTION_IMAGE = 'https://alizetemizlik.com.tr/wp-content/uploads/2014/07/Alize_temizlik_16_1732x1155-1500x430.jpg'

const SANAYI_BULLETS = [
  '* Üretim Alanları Temizliği',
  '* Genel koruyucu Temizlik',
  '* Ofis Alanları temizliği',
  '* Cam ve Dış cephe Temizliği',
]

const ZEMIN_BULLETS = [
  '* Zemin Kontrolü',
  '* Mermer silim ve Cila uygulama',
  '* Sert zemin Bakımı',
]

export default function SanayiTesisleri() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const scrollPercent = (rect.top + rect.height) / (window.innerHeight + rect.height)
      const offset = (scrollPercent - 0.5) * 100
      const img = sectionRef.current.querySelector('.parallax-img') as HTMLElement
      if (img) {
        img.style.transform = `translateY(${offset}px)`
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div ref={sectionRef} className="relative w-full overflow-hidden">
      <div className="absolute inset-0 z-0 h-[800px]">
        <div className="parallax-img absolute inset-[-200px_0]">
          <Image
            src={SECTION_IMAGE}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            quality={90}
          />
        </div>
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 max-w-[1030px] mx-auto px-4 py-24 text-left">
        <h2 className="text-white text-2xl font-bold mb-6 text-left">
          Sanayi Tesisleri & Zemin Bakımı
        </h2>

        <p className="text-white/90 leading-relaxed mb-6 text-left text-sm">
          Özel Tesislerinizin Güvenliğin son derece önemli olduğu nükleer enerji fabrikalarından (santrallerinden), emniyet kurallarının sıkı olduğu endüstri ve imalat sitelerine kadar her alanda ALİZE arzuladığınız tecrübe, destek ve deneyime sahiptir. Sizin temizlik beklentilerinizi karşılar. Güvenlik ve Emniyetini sağlamak için; ALİZE takım arkadaşlarını personelini müşteri beklentilerini karşılayacak altyapı ve tecrübe ile sürekli denetimine maruzdurlar ve gerektiğinde ek güvenlik eğitimleri almaktadırlar.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-white font-semibold text-base mb-3">Sanayi Tesisleri</h3>
            <ul className="space-y-2">
              {SANAYI_BULLETS.map((item, index) => (
                <li key={index} className="text-white/90 text-sm leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-3">Zemin Bakımı</h3>
            <p className="text-white/90 text-sm leading-relaxed mb-4">
              Tesisinizde periyoda ve talebe bağlı olarak zemin yüzey bakımları (cila uygulaması, parlatma) profesyonel ekibimiz tarafından uygun ekipman ve çevreye zarar vermeyen ürünlerle yapılmaktadır.
            </p>
            <ul className="space-y-2">
              {ZEMIN_BULLETS.map((item, index) => (
                <li key={index} className="text-white/90 text-sm leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
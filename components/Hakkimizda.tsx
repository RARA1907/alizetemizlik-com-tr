'use client'

import { useState } from 'react'
import Image from 'next/image'

const GALLERY_IMAGES = [
  { name: 'Alize_temizlik_9', path: '2015/03' },
  { name: 'Alize_temizlik_11', path: '2014/07' },
  { name: 'Alize_temizlik_20', path: '2014/07' },
  { name: 'Alize_temizlik_7', path: '2015/03' },
  { name: 'Alize_temizlik_17', path: '2014/07' },
  { name: 'Alize_temizlik_6', path: '2015/03' },
  { name: 'Alize_temizlik_5', path: '2015/03' },
  { name: 'Alize_temizlik_4', path: '2015/03' },
  { name: 'Alize_temizlik_3', path: '2015/03' },
  { name: 'Alize_temizlik_13', path: '2014/07' },
  { name: 'Alize_temizlik_12', path: '2014/07' },
  { name: 'Alize_temizlik_240', path: '2014/07' },
  { name: 'Alize_temizlik_14', path: '2014/07' },
  { name: 'Alize_temizlik_19', path: '2014/07' },
  { name: 'Alize_temizlik_21', path: '2014/07' },
  { name: 'Alize_temizlik_22', path: '2014/07' },
  { name: 'Alize_temizlik_23', path: '2014/07' },
]

const BASE_URL = 'https://alizetemizlik.com.tr/wp-content/uploads/'

export default function Hakkimizda() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const openLightbox = (img: typeof GALLERY_IMAGES[0]) => {
    setSelectedImage(`${BASE_URL}${img.path}/${img.name}_1732x1155.jpg`)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-[1030px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-[#1a365d] text-2xl font-bold mb-3">Hakkımızda</h2>
          <div className="w-16 h-0.5 bg-[#2c5282] mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {GALLERY_IMAGES.map((img, index) => {
            const thumbnailUrl = `${BASE_URL}${img.path}/${img.name}_1732x1155-1030x687.jpg`
            return (
              <button
                key={index}
                onClick={() => openLightbox(img)}
                className="block overflow-hidden rounded p-0 bg-none border-0 cursor-pointer hover:opacity-80 transition-opacity"
              >
                <Image
                  src={thumbnailUrl}
                  alt={`Alize Temizlik ${index + 1}`}
                  width={247}
                  height={165}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </button>
            )
          })}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-8"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white text-3xl font-bold hover:opacity-70"
          >
            ✕
          </button>
          <Image
            src={selectedImage}
            alt="Galeri"
            width={1200}
            height={800}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
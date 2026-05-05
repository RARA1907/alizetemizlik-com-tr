'use client'

import Image from 'next/image'

const SERVICES = [
  {
    title: 'ALIŞ VERİŞ MERKEZİ TEMİZLİĞİ',
    image: '2014/07/Alize_temizlik_19_1732x1155.jpg',
    description: 'Alış veriş merkezi, Süper market temizliği',
  },
  {
    title: 'ORTAK KULLANIM ALANI TEMİZLİĞİ',
    image: '2015/03/Alize_temizlik_5_1732x1155.jpg',
    description: 'Genel Ofis ve Ortak Kullanım Alanı Temizliği',
  },
  {
    title: 'OTOGAR VE HAVAALANI TEMİZLİĞİ',
    image: '2015/03/Alize_temizlik_3_1732x1155.jpg',
    description: 'Otogar ve Havaalanı Temizliği',
  },
  {
    title: 'SPOR SALONU VE STADYUM TEMİZLİĞİ',
    image: '2014/07/Alize_temizlik_27_1732x1155.jpg',
    description: 'Spor Salonu Temizliği',
  },
  {
    title: 'KONFERANS – BALO SALONLARI',
    image: '2014/07/Alize_temizlik_26_1732x1155.jpg',
    description: 'Konferans – Balo Salonları',
  },
  {
    title: 'HOUSEKEEPİNG HİZMETLERİ',
    image: '2015/03/Alize_temizlik_7_1732x1155.jpg',
    description: 'Housekeeping Hizmetleri',
  },
  {
    title: 'EĞİTİM KURUMLARI TEMİZLİĞİ',
    image: '2014/07/Alize_temizlik_22_1732x1155.jpg',
    description: 'Eğitim Kurumları',
  },
]

const BASE_URL = 'https://alizetemizlik.com.tr/wp-content/uploads/'

export default function Hizmetlerimiz() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-[1030px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-[#1a365d] text-2xl font-bold mb-3">Hizmetlerimiz</h2>
          <div className="w-16 h-0.5 bg-[#2c5282] mx-auto mb-3" />
          <p className="text-[#666666] text-base">Endüstriyel & Ticari Temizlik</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-[#e0e0e0] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="overflow-hidden">
                <Image
                  src={`${BASE_URL}${service.image}`}
                  alt={service.title}
                  width={344}
                  height={230}
                  className="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-4">
                <h5 className="text-[#333333] font-bold uppercase text-sm mb-2 text-center">
                  {service.title}
                </h5>
                <p className="text-[#666666] text-sm text-center">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
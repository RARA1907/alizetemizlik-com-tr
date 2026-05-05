export const metadata = { title: 'Hizmetlerimiz | Alize Temizlik' }
const hizmetler = [
  { icon: '🏬', title: 'AVM & Süpermarket Temizliği', desc: 'Yüksek ziyaretçi trafiğine sahip alışveriş merkezi ve süpermarketlerde günlük, haftalık ve dönemsel temizlik hizmetleri.' },
  { icon: '🏢', title: 'Ofis & Ortak Kullanım Alanı', desc: 'Genel ofis temizliği, koridorlar, lobiler, toplantı odaları ve ortak alanların hijyenik tutulması.' },
  { icon: '✈️', title: 'Havaalanı & Otogar Temizliği', desc: 'Yoğun yolcu trafiğine sahip havaalanı ve otogar terminallerinde kesintisiz profesyonel temizlik.' },
  { icon: '🏟️', title: 'Spor Salonu & Stadyum', desc: 'Fitness merkezleri, spor salonları ve stadyumlar için özel dezenfeksiyon ve temizlik programları.' },
  { icon: '🎪', title: 'Konferans & Balo Salonları', desc: 'Etkinlik öncesi hazırlık, etkinlik sırası ve sonrası kapsamlı temizlik hizmetleri.' },
  { icon: '🛏️', title: 'Housekeeping Hizmetleri', desc: 'Otel ve konaklama tesisleri için kat hizmetleri, oda temizliği ve çamaşır servisi.' },
  { icon: '🎓', title: 'Eğitim Kurumları', desc: 'Okul, üniversite ve eğitim tesislerinde sağlıklı ve hijyenik ortam sağlama.' },
  { icon: '🏭', title: 'Sanayi Tesisleri', desc: 'Emniyet kurallarının sıkı olduğu nükleer enerji tesislerinden imalat sitelerine kadar endüstriyel temizlik.' },
]
export default function Hizmetlerimiz() {
  return (
    <div className="pt-16">
      <div className="bg-blue-800 text-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl font-bold">Hizmetlerimiz</h1>
          <p className="text-blue-200 mt-2 text-sm">Her sektöre özel profesyonel çözümler</p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {hizmetler.map(h => (
            <div key={h.title} className="flex gap-4 p-6 border border-gray-100 rounded-xl hover:shadow-md hover:border-blue-200 transition-all">
              <div className="text-3xl shrink-0">{h.icon}</div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">{h.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

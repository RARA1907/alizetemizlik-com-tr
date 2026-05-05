import Image from 'next/image'

const SECTION_1_IMAGE = 'https://alizetemizlik.com.tr/wp-content/uploads/2014/07/Alize_temizlik_4_1732x1155-1500x430.jpg'
const SECTION_2_IMAGE = 'https://alizetemizlik.com.tr/wp-content/uploads/2014/07/Alize_temizlik_16_1732x1155-1500x430.jpg'

const SECTION_1_BULLETS = [
  '* Üretim Alanları Temizliği',
  '* Genel koruyucu Temizlik',
  '* Ofis Alanları temizliği',
  '* Cam ve Dış cephe Temizliği',
]

const SECTION_2_BULLETS = [
  '* Zemin Kontrolü',
  '* Mermer silim ve Cila uygulama',
  '* Sert zemin Bakımı',
]

function ParallaxSection({
  imageSrc,
  heading,
  paragraph,
  bullets,
}: {
  imageSrc: string
  heading: string
  paragraph: string
  bullets: string[]
}) {
  return (
    <section className="relative w-full py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 max-w-[1030px] mx-auto px-4 text-left">
        <h2 className="text-white text-2xl font-bold mb-6 text-left">
          {heading}
        </h2>

        <p className="text-white/90 leading-relaxed mb-8 text-left">
          {paragraph}
        </p>

        <ul className="space-y-2 text-left">
          {bullets.map((item, index) => (
            <li key={index} className="text-white/90 text-sm leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function SanayiTesisleri() {
  return (
    <div className="w-full">
      <ParallaxSection
        imageSrc={SECTION_1_IMAGE}
        heading="Sanayi Tesisleri"
        paragraph="Özel Tesislerinizin Güvenliğin son derece önemli olduğu nükleer enerji fabrikalarından (santrallerinden), emniyet kurallarının sıkı olduğu endüstri ve imalat sitelerine kadar her alanda ALİZE arzuladığınız tecrübe, destek ve deneyime sahiptir. Sizin temizlik beklentilerinizi karşılar. Güvenlik ve Emniyetini sağlamak için; ALİZE takım arkadaşlarını personelini müşteri beklentilerini karşılayacak altyapı ve tecrübe ile sürekli denetimine maruzdurlar ve gerektiğinde ek güvenlik eğitimleri almaktadırlar."
        bullets={SECTION_1_BULLETS}
      />

      <ParallaxSection
        imageSrc={SECTION_2_IMAGE}
        heading="Zemin Bakımı"
        paragraph="Tesisinizde periyoda ve talebe bağlı olarak zemin yüzey bakımları (cila uygulaması, parlatma ) profesyonel ekibimiz tarafından uygun ekipman ve çevreye zarar vermeyen ürünlerle yapılmaktadır."
        bullets={SECTION_2_BULLETS}
      />
    </div>
  )
}
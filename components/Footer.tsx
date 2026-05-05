export default function Footer() {
  return (
    <footer className="bg-[#1a365d] w-full">
      <div className="max-w-[1030px] mx-auto px-5 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-white text-sm mb-3 text-left">
              Endüstriyel & Ticari Temizlik
            </h3>
            <ul className="space-y-1.5">
              <li className="text-xs text-white/80 text-left">• Alış Veriş Merkezi</li>
              <li className="text-xs text-white/80 text-left">• Genel Ofis ve ortak Kullanım Alanı</li>
              <li className="text-xs text-white/80 text-left">• Otogar ve Havaalanı</li>
              <li className="text-xs text-white/80 text-left">• Spor Salonu ve Stadyum</li>
              <li className="text-xs text-white/80 text-left">• Konferans – Balo ve Eğitim Salonları</li>
              <li className="text-xs text-white/80 text-left">• Housekeeping – Kat ve Oda Hizmetleri</li>
              <li className="text-xs text-white/80 text-left">• Eğitim Kurumları</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm mb-3 text-left">
              Sanayi Tesisleri Temizliği
            </h3>
            <ul className="space-y-1.5">
              <li className="text-xs text-white/80 text-left">• Üretim Alanları Temizliği</li>
              <li className="text-xs text-white/80 text-left">• Genel Koruyucu Temizlik</li>
              <li className="text-xs text-white/80 text-left">• Ofis Alanları temizliği</li>
              <li className="text-xs text-white/80 text-left">• Cam ve Dış Cephe Temizliği</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm mb-3 text-left">
              Yönetim Hizmetleri
            </h3>
            <ul className="space-y-1.5">
              <li className="text-xs text-white/80 text-left">• Tesis Yönetimi Hizmetleri</li>
              <li className="text-xs text-white/80 text-left">• Tahmil - Tahliye Hizmeti</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-sm mb-3 text-left">
              Zemin Bakımı
            </h3>
            <ul className="space-y-1.5">
              <li className="text-xs text-white/80 text-left">• Zemin Kontrolü</li>
              <li className="text-xs text-white/80 text-left">• Mermer Silim ve Cila Uygulama</li>
              <li className="text-xs text-white/80 text-left">• Sert Zemin Bakımı</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 text-center text-white/60 text-xs py-4">
        © 2015 – Alize Temizlik
      </div>
    </footer>
  )
}
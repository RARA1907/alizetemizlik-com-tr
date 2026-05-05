export const metadata = { title: 'İletişim | Alize Temizlik' }
export default function Iletisim() {
  return (
    <div className="pt-16">
      <div className="bg-blue-800 text-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl font-bold">İletişim</h1>
          <p className="text-blue-200 mt-2 text-sm">Teklif ve bilgi için bize ulaşın</p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div>
            <h2 className="font-bold text-gray-800 mb-4 uppercase tracking-widest text-xs text-blue-700">İletişim Bilgileri</h2>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-3"><span>📍</span><span>Doğukaya Mah. Termesos Bulvarı<br />Satıcılar Sitesi B Blok No:38/B<br />Muratpaşa / Antalya</span></li>
              <li><span>📞 </span><a href="tel:02423110200" className="text-blue-700 hover:underline">0(242) 311 0200</a></li>
              <li><span>📠 </span><span>+90(242) 311 0304</span></li>
              <li><span>📱 </span><a href="tel:05322921997" className="text-blue-700 hover:underline">0(532) 292 1997</a></li>
              <li><span>✉️ </span><a href="mailto:info@alizetemizlik.com.tr" className="text-blue-700 hover:underline">info@alizetemizlik.com.tr</a></li>
            </ul>
          </div>
        </div>
        <form action="https://formspree.io/f/info@alizetemizlik.com.tr" method="POST" className="space-y-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Adınız Soyadınız</label>
            <input type="text" name="name" required className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">E-posta</label>
            <input type="email" name="email" required className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Telefon</label>
            <input type="tel" name="phone" className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Mesajınız</label>
            <textarea name="message" rows={4} required className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-400 resize-none" />
          </div>
          <button type="submit" className="w-full bg-blue-700 text-white py-2.5 rounded text-sm font-semibold hover:bg-blue-800 transition-colors">
            Gönder
          </button>
        </form>
      </div>
    </div>
  )
}

'use client'

export default function Iletisim() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/mwpkvgnd', {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        alert('Mesajınız gönderildi! En kısa sürede size dönüş yapacağız.')
        form.reset()
      } else {
        alert('Bir hata oluştu, lütfen tekrar deneyin.')
      }
    } catch (error) {
      alert('Bir hata oluştu, lütfen tekrar deneyin.')
    }
  }

  return (
    <section id="iletisim" className="py-16 bg-white">
      <div className="max-w-[1030px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-[#1a365d] text-2xl font-bold mb-3">İletişim</h2>
          <div className="w-16 h-0.5 bg-[#2c5282] mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-[#333] font-bold text-base mb-4 text-center">Adresimiz</h3>
            <div className="mb-6 text-center">
              <img
                src="/images/logo-alize.png"
                alt="Alize Temizlik"
                className="h-12 mb-4 mx-auto"
              />
              <p className="text-[#666] text-sm">
                Doğukaya Mah. Termesos Bulvarı Satıcılar Sitesi B Blok No:38/B<br />
                <strong>Muratpaşa – Antalya-Türkiye</strong>
              </p>
              <p className="text-[#666] text-sm mt-2">
                T : +90(242) 311 0200<br />
                F : +90(242) 311 0304<br />
                M : +90(532) 292 1997
              </p>
              <p className="text-[#666] text-sm mt-2">
                info@alizetemizlik.com.tr
              </p>
            </div>

            <h3 className="text-[#333] font-bold text-base mb-4 text-center">Neredeyiz?</h3>
            <div className="rounded-lg overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3190.8234764874874!2d30.71098731528428!3d36.88172297987796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c390f0c0c9e1b1%3A0x4a7c3b5a5c5b3a5a!2sSat%C4%B1c%C4%B1lar%20Sitesi%2C%20Do%C4%9Fukaya%2C%20Muratpa%C5%9Fa%2FAntalya!5e0!3m2!1str!2str!4v1620000000000!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Alize Temizlik Konum"
              />
            </div>
          </div>

          <div>
            <h3 className="text-[#333] font-bold text-base mb-4 text-center">İletişim Formu</h3>
            <h4 className="text-[#666] font-semibold text-sm mb-4 text-center">Bize posta gönderiniz</h4>

            <form
              action="https://formspree.io/f/mwpkvgnd"
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <input type="hidden" name="_subject" value="Alize Temizlik - Yeni Mesaj" />
              <input type="hidden" name="_to" value="ragipbalci@gmail.com" />
              <input type="hidden" name="_gotcha" />

              <div>
                <label className="block text-sm font-medium text-[#333] mb-1">
                  Adınız Soyadınız *
                </label>
                <input
                  type="text"
                  name="Ad Soyad"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2c5282] focus:border-[#2c5282] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#333] mb-1">
                  E-Mailiniz *
                </label>
                <input
                  type="email"
                  name="Email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2c5282] focus:border-[#2c5282] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#333] mb-1">
                  Mesajınız *
                </label>
                <textarea
                  name="Mesaj"
                  required
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2c5282] focus:border-[#2c5282] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2c5282] text-white py-3 rounded-lg font-medium hover:bg-[#1a365d] transition-colors"
              >
                Gönder
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
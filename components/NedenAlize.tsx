export default function NedenAlize() {
  const cards = [
    {
      title: 'Outsourcing',
      subtitle: 'Düşük maliyete yüksek kalite için',
      body: 'Binalarınızın, Otelinizin, Sağlık merkezinizin veya üretim tesisinizin bütün hizmetlerini kendiniz yerine getirmek zorunda değilsiniz. ALİZE Stratejik çözüm ortağınız olarak; Bütçe ve kontrollü maliyet sağlarken, siz hizmet alanınıza odaklanarak, outsourcing ile daha verimli dışarıdan daha ucuza ve uzman kalitesinde hizmet alın.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: 'Kalite Politikası',
      subtitle: null,
      body: 'Sunduğumuz kaliteli hizmet ve izlediğimiz politika müşterilerimizin kendi işlerine odaklanmalarını sağlayarak performanslarını olumlu yönde etkiler. ALİZE çalışanları, firmamızın politika ve kalite beklentilerine uygun kişi ve kurumlardan seçilmekte, görevlerine başlamadan önce hizmet konuları ile ilgili tüm temel eğitimlerini ve sertifikalarını almaktadırlar.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      title: '"smart" Tekniği',
      subtitle: 'Dış cephe ve Cam temizliğinde',
      body: 'ALİZE kendi operasyonel başarısını en üst düzeye taşımayı amaçlarken ihtiyaçlar sonucunda gelişen dünya teknolojilerini de takip etmektedir. Zaman, emek, para ve iş gücü kazanımı sağlayan modern dünya teknolojilerinden aldığı ilhamla uzun bir çalışmanın eseri olan kendi cam ve dış cephe yıkama sistemini kullanmaktadır.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: 'Eğitim Politikası',
      subtitle: null,
      body: 'Eğitim ve geliştirme, Şirketimizin temel stratejisinin bir parçasıdır ve iş planına bağlı olarak sürekli değerlendirilir. Alize, Yönetici kadroları ve personeline mesleki eğitimlerinin yanı sıra, toplam kalite bilincine sahip personel olabilmeleri için gerek idari gerekse uygulamalı olarak iş başı sürekli eğitim vermektedir.',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m13-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
  ]

  return (
    <section className="w-full bg-[#f7fafc] py-16">
      <div className="max-w-[1030px] mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-[#1a365d] mb-12 font-['Open_Sans']">
          Neden Alize?
        </h2>
        <div className="grid grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md border border-gray-100 flex gap-6 items-start"
            >
              <div className="w-16 h-16 bg-[#1a365d] rounded-full flex items-center justify-center flex-shrink-0">
                {card.icon}
              </div>
              <div>
                <h3 className="text-[#1a365d] font-bold text-lg mb-1 font-['Open_Sans']">
                  {card.title}
                </h3>
                {card.subtitle && (
                  <p className="text-[#2c5282] font-semibold text-sm mb-3 font-['Open_Sans']">
                    {card.subtitle}
                  </p>
                )}
                <p className="text-[#666666] text-sm leading-relaxed font-['Open_Sans']">
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
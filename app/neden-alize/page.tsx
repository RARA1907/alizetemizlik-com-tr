export const metadata = { title: 'Neden Alize? | Alize Temizlik' }
const nedenler = [
  { icon: '🏆', title: 'Deneyim', desc: '10 yılı aşkın sektör deneyimi ve yüzlerce tamamlanmış proje.' },
  { icon: '👥', title: 'Uzman Kadro', desc: 'Sürekli eğitim alan, işinin uzmanı profesyonel temizlik personeli.' },
  { icon: '🌿', title: 'Çevre Bilinci', desc: 'Çevre dostu ürünler ve sürdürülebilir temizlik yöntemleri.' },
  { icon: '🔧', title: 'Modern Ekipman', desc: 'Teknolojik gelişmeleri takip eden güncel makine ve ekipmanlar.' },
  { icon: '📋', title: 'Şeffaf Çalışma', desc: 'Etik kurallara ve yasal yükümlülüklere tam uyum, raporlama.' },
  { icon: '🕐', title: '7/24 Destek', desc: 'Acil durumlarda kesintisiz destek ve esnek çalışma saatleri.' },
]
export default function NedenAlize() {
  return (
    <div className="pt-16">
      <div className="bg-blue-800 text-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl font-bold">Neden Alize?</h1>
          <p className="text-blue-200 mt-2 text-sm">Bizi tercih etmeniz için 6 neden</p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {nedenler.map(n => (
            <div key={n.title} className="text-center p-7 border border-gray-100 rounded-xl hover:shadow-md transition-all">
              <div className="text-4xl mb-4">{n.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{n.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{n.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

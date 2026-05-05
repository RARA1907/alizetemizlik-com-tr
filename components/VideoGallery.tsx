const VIDEOS = [
  {
    videoId: 'XEAVQ36MFT0',
    title: 'Otobüs Temizlik - Uygulama Örneği',
  },
  {
    videoId: 'ue6_rJbrqI0',
    title: 'Araç Zemini Temizleme',
  },
  {
    videoId: 'Y2ym3etKzq4',
    title: 'Tavan-Zemin Temizliği',
  },
  {
    videoId: '5-jK9InX3VE',
    title: 'Araç Temizliği',
  },
  {
    videoId: 'm2GmFcbg9Js',
    title: 'Araç Temizliği',
  },
  {
    videoId: '42Nh7VtBDns',
    title: 'Alize Temizlik',
  },
  {
    videoId: 'LlhExlmcYDg',
    title: 'Araç Zemini Temizlik',
  },
  {
    videoId: 'zAAYYJCK12o',
    title: 'Alize Temizlik',
  },
]

export default function VideoGallery() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-[1030px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-[#1a365d] text-2xl font-bold mb-3">Uygulama Örnekleri</h2>
          <div className="w-16 h-0.5 bg-[#2c5282] mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {VIDEOS.map((video, index) => (
            <div key={index} className="rounded-lg overflow-hidden">
              <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&modestbranding=1&showinfo=0&color=white`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                />
              </div>
              <p className="text-[#333] text-sm font-medium text-center mt-3 px-2">
                {video.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
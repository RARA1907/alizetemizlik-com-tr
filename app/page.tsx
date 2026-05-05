import Header from '@/components/Header'
import HeroSlider from '@/components/HeroSlider'
import Hakkimizda from '@/components/Hakkimizda'
import Hizmetlerimiz from '@/components/Hizmetlerimiz'
import SanayiTesisleri from '@/components/SanayiTesisleri'
import NedenAlize from '@/components/NedenAlize'
import VideoGallery from '@/components/VideoGallery'
import Iletisim from '@/components/Iletisim'

export default function Home() {
  return (
    <>
      <main>
        <section id="top">
          <HeroSlider />
        </section>
        <section id="hakkimizda">
          <Hakkimizda />
        </section>
        <section id="hizmetlerimiz">
          <Hizmetlerimiz />
        </section>
        <SanayiTesisleri />
        <section id="nedenalize">
          <NedenAlize />
        </section>
        <section id="uygulama">
          <VideoGallery />
        </section>
        <section id="iletisim">
          <Iletisim />
        </section>
      </main>
    </>
  )
}
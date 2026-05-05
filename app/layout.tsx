import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Alize Temizlik | Endüstriyel & Ticari Temizlik Hizmetleri',
  description: 'Alize Temizlik — AVM, ofis, havaalanı, spor salonu ve sanayi tesisleri için profesyonel temizlik hizmetleri. Antalya.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body style={{ margin: 0, padding: 0, width: '100%', minHeight: '100vh' }}>
        <Header />
        <main style={{ width: '100%' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
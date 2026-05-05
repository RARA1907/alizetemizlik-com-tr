'use client'
import { useState } from 'react'
import Link from 'next/link'

const links = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/hakkimizda', label: 'Hakkımızda' },
  { href: '/hizmetlerimiz', label: 'Hizmetlerimiz' },
  { href: '/neden-alize', label: 'Neden Alize?' },
  { href: '/iletisim', label: 'İletişim' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <img src="/images/logo-alize.png" alt="Alize Temizlik" className="h-12 object-contain" />
          <span className="font-semibold text-blue-800 text-lg hidden sm:block">Alize Temizlik</span>
        </Link>
        <ul className="hidden md:flex gap-6">
          {links.map(l => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-gray-600 hover:text-blue-700 transition-colors font-medium">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href="tel:02423110200" className="hidden md:flex items-center gap-1 bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-800 transition-colors">
          📞 0(242) 311 0200
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600">
          <div className={`w-5 h-0.5 bg-gray-600 mb-1 transition-all ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-5 h-0.5 bg-gray-600 mb-1 ${open ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-gray-600 ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block px-6 py-3 text-gray-700 hover:bg-blue-50 border-b border-gray-100 text-sm">
              {l.label}
            </Link>
          ))}
          <a href="tel:02423110200" className="block px-6 py-3 text-blue-700 font-semibold text-sm">
            📞 0(242) 311 0200
          </a>
        </div>
      )}
    </nav>
  )
}

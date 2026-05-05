'use client'

const navLinks = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#hizmetlerimiz', label: 'Hizmetlerimiz' },
  { href: '#nedenalize', label: 'Neden Alize?' },
  { href: '#uygulama', label: 'Uygulama Örnekleri' },
  { href: '#iletisim', label: 'İletişim' },
]

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-[1440px] mx-auto px-5 flex items-center justify-between h-[70px]">
        <a href="/" className="flex items-center">
          <img
            src="/images/logo-alize.png"
            alt="Alize Temizlik"
            className="h-12 w-auto object-contain"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="font-[Open_Sans] text-sm text-[#333] hover:underline transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:02423110200"
          className="hidden md:flex items-center gap-2 text-[#2c5282] font-medium"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <span className="text-sm">0(242) 311 0200</span>
        </a>
      </div>
    </header>
  )
}
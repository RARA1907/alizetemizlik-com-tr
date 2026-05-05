# Hizmetlerimiz Section Spec

## Overview
"Hizmetlerimiz" (Our Services) section for Alize Temizlik site clone. Contains a heading, subheading, and 7 service items in a grid layout.

## Component
`src/components/Hizmetlerimiz.tsx`

## Layout
- Section max-width: 1030px centered
- Section padding: 40px vertical
- Background: white (#ffffff)
- Service items: CSS Grid, 3 columns on desktop (md), 2 on tablet, 1 on mobile
- Gap between items: 25px

## Content

### Section Header
- Heading: "Hizmetlerimiz" (h2)
- Subheading: "Endüstriyel & Ticari Temizlik" (p or h3)
- Centered above the grid

### Service Items (7 items)

| # | Title | Image | Description |
|---|-------|-------|-------------|
| 1 | ALIŞ VERİŞ MERKEZİ TEMİZLİĞİ | Alize_temizlik_19_1732x1155.jpg | Alış veriş merkezi, Süper market temizliği |
| 2 | ORTAK KULLANIM ALANI TEMİZLİĞİ | Alize_temizlik_5_1732x1155.jpg | Genel Ofis ve Ortak Kullanım Alanı Temizliği |
| 3 | OTOGAR VE HAVAALANI TEMİZLİĞİ | Alize_temizlik_3_1732x1155.jpg | Otogar ve Havaalanı Temizliği |
| 4 | SPOR SALONU VE STADYUM TEMİZLİĞİ | Alize_temizlik_27_1732x1155.jpg | Spor Salonu Temizliği |
| 5 | KONFERANS – BALO SALONLARI | Alize_temizlik_26_1732x1155.jpg | Konferans – Balo Salonları |
| 6 | HOUSEKEEPİNG HİZMETLERİ | Alize_temizlik_7_1732x1155.jpg | Housekeeping Hizmetleri |
| 7 | EĞİTİM KURUMLARI TEMİZLİĞİ | Alize_temizlik_22_1732x1155.jpg | Eğitim Kurumları |

Image base URL: `https://alizetemizlik.com.tr/wp-content/uploads/`

### Service Card Design
- White background
- Border: 1px solid #e0e0e0
- Border-radius: 8px
- Image on top (full width of card)
- Title below image as h5
- Description text below title
- Hover effect: image scales 1.05x with shadow, card shadow increases

## Colors
- Section background: #ffffff
- Heading: #333333
- Subheading: #666666
- Card title (h5): uppercase, bold, #333333
- Card description: #666666, text-sm

## Technical
- "use client" directive for hover interactivity
- Next.js Image component with sizes prop
- CSS Grid layout
- Tailwind CSS for styling
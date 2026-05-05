# Hakkimizda Section Spec

## Overview
"Hakkımızda" (About) section for Alize Temizlik site clone. Contains company mission/vision and a photo gallery.

## Component
`src/components/Hakkimizda.tsx`

## Layout
- Max width: 1030px centered
- Section title: "Hakkımızda" (h2)
- Two-column layout for Misyon/Vizyon with 40px gap
- Gallery below: 4-column CSS Grid, 10-15px gap, border-radius 4px on images
- Background: white (#ffffff)

## Colors
- Section background: #ffffff
- Heading text: #333333
- Body text: #666666
- Misyon/Vizyon labels: #2c5282 (blue)

## Content

### Section Title
- "Hakkımızda" as h2
- Color: #333333

### Two Columns

#### Misyon (left)
- Subheading: "misyon" (uppercase, bold)
- Text: "Etik kurallara, yasa ve yönetmeliklere uygun, şeffaf çalışma anlayışı, çevre bilincine duyarlı, Sektörde Sahip olduğu politika ve prosedürlerden aldığı güçle, teknolojik gelişmeleri takip ederek, profesyonel yönetim kadrosu ve deneyimli işinin uzmanı çalışanlarımızla, sistematik, disiplin içinde sürekli eğitim, kaliteli, özverili kendi operasyonel başarısını en üst düzeye taşımayı amaçlayan, daha verimli çalışarak"

#### Vizyon (right)
- Subheading: "vizyon" (uppercase, bold)
- Full text: "ALİZE bina yönetimi, temizlik ve hijyen sektöründe dünya genelindeki tüm gelişmeleri takip ederek, Koşulsuz Müşteri Memnuniyeti odaklı personel politikası ile hizmet vermektir. Hizmet verdiği tüm alanlarda bina kullanıcıları ve tesis ziyaretçilerinin sağlıklı ve hijyenik ortamlarda bulunmasını sağlamak Alize'nin istikrarlı hizmet güvencesindedir."

### Gallery Grid
4-column grid, 16 images:

| Image | Path |
|-------|------|
| Alize_temizlik_9 | 2015/03 |
| Alize_temizlik_11 | 2014/07 |
| Alize_temizlik_20 | 2014/07 |
| Alize_temizlik_7 | 2015/03 |
| Alize_temizlik_17 | 2014/07 |
| Alize_temizlik_6 | 2015/03 |
| Alize_temizlik_5 | 2015/03 |
| Alize_temizlik_4 | 2015/03 |
| Alize_temizlik_3 | 2015/03 |
| Alize_temizlik_13 | 2014/07 |
| Alize_temizlik_12 | 2014/07 |
| Alize_temizlik_240 | 2014/07 |
| Alize_temizlik_14 | 2014/07 |
| Alize_temizlik_19 | 2014/07 |
| Alize_temizlik_21 | 2014/07 |
| Alize_temizlik_22 | 2014/07 |

- All images: `-1030x687.jpg` suffix
- Base URL: https://alizetemizlik.com.tr/wp-content/uploads/
- Each image links to full-size (original 1732x1155)

## Technical
- Use Next.js Image component with sizes prop
- CSS Grid for gallery
- Static component (no 'use client' needed for basic gallery - uses simple anchor links)
- Lightbox optional (can be added later with client component)
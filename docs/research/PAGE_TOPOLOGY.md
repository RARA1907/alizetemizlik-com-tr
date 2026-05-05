# Alize Temizlik - Page Topology

## Section Order (top to bottom)

1. **Header/Nav** - Fixed navigation with logo, menu items, contact info
2. **Hero Slider** - Full-width image slider with 5 slides, text overlay, CTA buttons
3. **Hakkımızda** - Mission/Vision section with gallery (16 images grid)
4. **Hizmetlerimiz** - Service categories with icons and descriptions
5. **Sanayi Tesisleri** - Industrial section with parallax background, bullet points
6. **Zemin Bakımı** - Floor maintenance section with image
7. **Tesis Yönetimi** - Facility management section with blockquote
8. **Tahmil-Tahliye** - Loading/unloading services
9. **Neden Alize?** - 4 feature cards (Outsourcing, Kalite Politikası, Smart Tekniği, Eğitim Politikası)
10. **Uygulama Örnekleri** - 8 YouTube video embeds in grid
11. **İletişim** - Contact form, address, map
12. **Footer** - Service categories summary, copyright

## Layout Structure

- Max width: 1440px centered
- Section padding: 60px-80px vertical
- Content max-width: 1030px for text sections
- Gallery grid: 4 columns desktop, 2 columns tablet, 1 column mobile
- Video grid: 4 columns desktop, 2 columns tablet, 1 column mobile

## Fixed/Sticky Elements

- **Header**: position: fixed, always visible on scroll
- **Navigation**: Transparent on hero, solid on scroll (changes at ~100px)

## Z-Index Layers

1. Header/Nav (fixed): z-index highest
2. Hero slider content
3. Section content
4. Parallax backgrounds: z-index lower

## Responsive Breakpoints

- Desktop: 1440px
- Tablet: 768px
- Mobile: 390px
# Header Component Specification

## Overview
Fixed navigation bar for Alize Temizlik website clone.

## Source
- Original site: https://alizetemizlik.com.tr
- Screenshot reference: `docs/design-references/homepage-desktop-1440.png`

## Visual Design

### Layout
- Position: fixed, top: 0, full width
- Height: ~70px
- Max width: 1440px, centered with auto margins
- Padding: 0 20px horizontal

### Colors
- Background: white (#ffffff)
- Menu text: #333333 (dark gray)
- Phone text: #2c5282 (secondary blue)
- Border bottom: 1px solid #e2e8f0
- Shadow: subtle box-shadow

### Typography
- Font: Open Sans
- Menu items: regular weight, dark blue text
- Hover: underline effect

## Structure

### Left (Logo)
- Image: `https://alizetemizlik.com.tr/wp-content/uploads/2015/03/logo_1-300x138.png`
- Height: ~46px (proportional to original 300x138)
- Links to "/"

### Center (Navigation Menu)
| Label | Link |
|-------|------|
| Ana Sayfa | / |
| Hakkımızda | #hakkimizda |
| Hizmetlerimiz | #hizmetlerimiz |
| Neden Alize? | #nedenalize |
| Uygulama Örnekleri | #uygulama |
| İletişim | #iletisim |

### Right (Contact Info)
- Phone icon
- Number: 0(242) 311 0200
- Clickable tel: link

## Technical Implementation
- Next.js with "use client" directive
- Standard HTML/CSS/Tailwind
- Logo via external URL
- Anchor links for smooth scrolling (single-page layout)

## Component File
- Location: `src/components/Header.tsx` (or `components/Header.tsx` if no src folder exists)
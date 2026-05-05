# HeroSlider Component Specification

## Purpose
Full-width hero image slider for Alize Temizlik homepage clone.

## Design Reference
Screenshot: `docs/design-references/homepage-desktop-1440.png`

## Images (5 slides)
1. https://alizetemizlik.com.tr/wp-content/uploads/2014/07/Alize_temizlik_240_1732x1155-1500x1000.jpg
2. https://alizetemizlik.com.tr/wp-content/uploads/2015/03/Alize_temizlik_3_1732x1155-1500x1000.jpg
3. https://alizetemizlik.com.tr/wp-content/uploads/2015/03/Alize_temizlik_7_1732x1155-1500x1000.jpg
4. https://alizetemizlik.com.tr/wp-content/uploads/2015/03/Alize_temizlik_6_1732x1155-1500x1000.jpg
5. https://alizetemizlik.com.tr/wp-content/uploads/2015/03/Alize_temizlik_4_1732x1155-1500x1000.jpg

## Content Overlay
- Title: "Firmanız için arzuladığınız tecrübe, destek ve deneyim için ALİZE"
- Phone: "0(242) 311 0200"
- Button 1: "Neden Alize" → `#nedenalize`
- Button 2: "İletişim" → `#iletisim`

## Styles
- Full viewport width, height ~500-600px
- Image: cover/center with dark overlay (rgba(0,0,0,0.5))
- Text: white, centered, large font
- Auto-rotate: 5 seconds, fade transition
- Navigation dots at bottom center
- Previous/Next arrows on sides

## Colors
- Text: #ffffff
- Overlay: rgba(0,0,0,0.5)
- Dots active: #ffffff, inactive: rgba(255,255,255,0.5)

## Technical
- "use client" directive (interactive with auto-rotate)
- useState for current slide
- CSS transitions for fade effect
- Next.js Image component with fill + objectFit cover
- Arrow key navigation (optional)
- No external slider library
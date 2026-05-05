# VideoGallery Section Spec

## Overview
"Uygulama Örnekleri" (Application Examples) section for Alize Temizlik homepage. Contains 8 YouTube video embeds in a responsive grid.

## Component
`src/components/VideoGallery.tsx`

## Layout
- Section max-width: 1030px centered
- Section padding: 40px vertical
- Background: white (#ffffff)
- Video grid: CSS Grid, 4 columns on desktop, 2 on tablet, 1 on mobile
- Gap between videos: 25px
- Section heading centered above the grid

## Content

### Section Header
- Heading: "Uygulama Örnekleri" (h2)
- Centered, below heading separator line

### Video Items (8 items)

| # | YouTube URL | Video ID | Title |
|---|-------------|----------|-------|
| 1 | https://www.youtube.com/watch?v=XEAVQ36MFT0 | XEAVQ36MFT0 | Otobüs Temizlik - Uygulama Örneği |
| 2 | https://www.youtube.com/watch?v=ue6_rJbrqI0 | ue6_rJbrqI0 | Araç Zemini Temizleme |
| 3 | https://www.youtube.com/watch?v=Y2ym3etKzq4 | Y2ym3etKzq4 | Tavan-Zemin Temizliği |
| 4 | https://www.youtube.com/watch?v=5-jK9InX3VE | 5-jK9InX3VE | Araç Temizliği |
| 5 | https://www.youtube.com/watch?v=m2GmFcbg9Js | m2GmFcbg9Js | Araç Temizliği |
| 6 | https://www.youtube.com/watch?v=42Nh7VtBDns | 42Nh7VtBDns | Alize Temizlik |
| 7 | https://www.youtube.com/watch?v=LlhExlmcYDg | LlhExlmcYDg | Araç Zemini Temizlik |
| 8 | https://www.youtube.com/watch?v=zAAYYJCK12o | zAAYYJCK12o | Alize Temizlik |

Embed URL format: `https://www.youtube.com/embed/{videoId}?rel=0`

## Video Card Design
- iframe with 16:9 aspect ratio (padding-top: 56.25% trick)
- Border-radius: 8px on iframe container
- No border, no shadow — clean white background
- Full responsive width within grid cell

## Colors
- Section background: #ffffff
- Heading: #333333
- Subheading/separator: #666666

## Technical
- Static server component (no "use client" directive needed)
- Standard HTML iframe element (not Next.js)
- CSS Grid for layout
- padding-top percentage hack for 16:9 aspect ratio
- Tailwind CSS for styling

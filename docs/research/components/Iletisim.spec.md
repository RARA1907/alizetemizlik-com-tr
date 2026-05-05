# İletişim Section Component Specification

## Overview
- **Component:** `Iletisim.tsx`
- **Type:** Reusable section component
- **Location:** `src/components/Iletisim.tsx`
- **Purpose:** Contact section with info, map placeholder, and contact form

## Content Structure

### 1. Contact Info (Left Column)
- **Heading:** "Adresimiz" (h3)
- **Logo:** https://alizetemizlik.com.tr/wp-content/uploads/2015/03/logo_1-300x138.png
- **Address:** Doğukaya Mah. Termesos Bulvarı Satıcılar Sitesi B Blok No:38/B Muratpaşa – Antalya-Türkiye
- **Phone/Fax/Mobile:** T : +90(242) 311 0200 | F : +90(242) 311 0304 | M : +90(532) 292 1997
- **Email:** info@alizetemizlik.com.tr

### 2. Map Placeholder (Center)
- **Heading:** "Neredeyiz?" (h3)
- **Content:** Placeholder div with location icon/text
- **Note:** Google Maps iframe requires API key; use styled placeholder

### 3. Contact Form (Right Column)
- **Heading:** "İletişim Formu" (h3)
- **Sub-heading:** "Bize posta gönderiniz" (h4)
- **Fields:**
  - "Adınız Soyadınız *" — text input (required)
  - "E-Mailiniz *" — email input (required)
  - "Mesajınız *" — textarea (required)
  - "Gönder" button
- **Form Action:** https://formspree.io/f/info@alizetemizlik.com.tr

## Layout
- Two columns: info/map on left (60%), form on right (40%)
- Stacked on mobile (single column)
- Max width: 1030px centered
- Padding: 40px vertical
- Background: white (#ffffff)
- Section bg: #f7fafc

## Colors
| Element | Color |
|---------|-------|
| Section background | #f7fafc |
| Card background | #ffffff |
| Headings | #333333 |
| Body text | #666666 |
| Sub-labels | #666666 |
| Form labels | #333333 |
| Input borders | #e2e8f0 |
| Button bg | #2c5282 |
| Button hover | #1a365d |
| Button text | #ffffff |

## Typography
- Section heading (h2): text-2xl, font-bold
- Column headings (h3): text-lg, font-bold
- Sub-heading (h4): text-sm, font-semibold
- Labels: text-xs
- Body: text-sm

## Props
None required — component is self-contained with static content.

## Technical Notes
- Use Next.js `Image` component for logo
- Use `use client` for form (if adding interactivity later)
- Static HTML form with Formspree action
- Responsive: grid-cols-1 on mobile, grid-cols-2 on desktop

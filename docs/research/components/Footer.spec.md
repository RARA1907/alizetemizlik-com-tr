# Footer Component Specification — Alize Temizlik

## 1. Concept & Vision

A professional, information-rich footer for Alize Temizlik — a commercial and industrial cleaning company based in Antalya. The footer serves as a comprehensive service directory, giving visitors a clear overview of all cleaning categories offered. The design is authoritative, clean, and corporate — reflecting the reliability of a trusted B2B service provider.

## 2. Design Language

- **Aesthetic:** Corporate service industry — clean, structured, trustworthy
- **Color Palette:**
  - Background: `#1a365d` (dark navy — `--color-primary`)
  - Text: `#ffffff` (white, 100% for headings, ~80% for body)
  - Column dividers: subtle separation via spacing
- **Typography:**
  - Font: `Open Sans` via CSS variable `var(--font-primary)`
  - Headings: `font-semibold`, white
  - Body: `text-sm`, white with 80% opacity
- **Spatial System:**
  - Max width: `1440px` centered
  - Horizontal padding: `px-5` (20px)
  - Vertical padding: `py-10` (40px)
  - Column gap: `gap-8` (32px)
  - List item spacing: `space-y-2` (8px)
- **Motion:** None — static footer

## 3. Layout & Structure

```
┌─────────────────────────────────────────────────────────────┐
│ MAX-WIDTH 1440px, centered                                  │
│  ┌─────────────┬─────────────┬─────────────┐                │
│  │ Endüstriyel │ Sanayi      │ Yönetim    │                │
│  │ & Ticari    │ Tesisleri   │ Hizmetleri │                │
│  │ Temizlik    │ Temizliği   │             │                │
│  │ (7 items)  │ (4 items)   │ (2 items)  │                │
│  └─────────────┴─────────────┴─────────────┘                │
│                                                              │
│  ┌──────────────────────────────┐                           │
│  │ Zemin Bakımı (3 items)       │                           │
│  └──────────────────────────────┘                           │
│                                                              │
│  ────────────────────────────────────────                    │
│  © 2015 – Alize Temizlik                                    │
└─────────────────────────────────────────────────────────────┘
```

- 3-column grid for main service categories
- Full-width section for Zemin Bakımı below
- Copyright bar at bottom with top border

## 4. Features & Interactions

- Static component — no interactivity
- Full viewport width with max-width container inside
- All text white on dark navy background

## 5. Component Inventory

### Footer Container
- `footer` element
- `bg-[#1a365d]` background
- `w-full`
- Top border separator for copyright section

### Service Category Columns (x3)
- `h3` heading: `font-semibold text-white text-base mb-3`
- `ul` list: `space-y-2`
- `li` items: `text-sm text-white/80`

### Zemin Bakımı Section
- Full-width below columns
- Same heading and list styling

### Copyright Bar
- `border-t border-white/20`
- `text-center text-white/60 text-xs py-4`
- Text: `© 2015 – Alize Temizlik`

## 6. Technical Approach

- **Framework:** Next.js with TypeScript
- **Styling:** Tailwind CSS utility classes
- **Component type:** Server component (no 'use client')
- **File:** `components/Footer.tsx`
- **No external dependencies**

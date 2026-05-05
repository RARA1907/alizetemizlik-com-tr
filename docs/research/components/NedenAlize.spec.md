# NedenAlize Component Specification

## Overview
Section component for Alize Temizlik homepage displaying 4 feature cards with heading "Neden Alize?"

## Layout
- Section background: #f7fafc (light gray)
- 4 columns on desktop (lg:), 2 on tablet (md:), 1 on mobile
- Max width container centered
- Section heading centered above cards

## Colors
| Element | Color |
|---------|-------|
| Section bg | #f7fafc |
| Card bg | #ffffff |
| Card border | #e2e8f0 |
| Title text | #333333 |
| Body text | #666666 |
| Icon container bg | #f0f7ff |

## Content

### Card 1: Outsourcing
- **Title:** Outsourcing (h3)
- **Bold text:** "Düşük maliyete yüksek kalite için: Outsourcing"
- **Body:** "Binalarınızın, Otelinizin, Sağlık merkezinizin veya üretim tesisinizin bütün hizmetlerini kendiniz yerine getirmek zorunda değilsiniz. ALİZE Stratejik çözüm ortağınız olarak ; Bütçe ve kontrollü maliyet sağlarken, siz hizmet alanınıza odaklanarak, outsourcing ile daha verimli dışarıdan daha ucuza ve uzman kalitesinde hizmet alın. Temizlik ve tesis yönetimi alanlarındaki tüm süreçleri entegre olarak sizin adınıza yöneten ALİZE, işletmeniz için maksimum verimlilik ve maksimum faydayı amaçlar."

### Card 2: Kalite Politikası
- **Title:** Kalite Politikası (h3)
- **Body:** "Sunduğumuz kaliteli hizmet ve izlediğimiz politika müşterilerimizin kendi işlerine odaklanmalarını sağlayarak performanslarını olumlu yönde etkiler ve daha verimli çalışmalarını sağlar. ALİZE çalışanları, firmamızın politika ve kalite beklentilerine uygun kişi ve kurumlardan seçilmekte, görevlerine başlamadan önce hizmet konuları ile ilgili tüm temel eğitimlerini ve sertifikalarını almaktadırlar. Marka yaşantıları boyunca da denetleme ve eğitimlerle hizmet kalitesini daima en üst seviyede tutmaktadırlar. Bu doğrultuda firmamız; tüm değerli ALİZE müşterilerinin beklentilerini sürekli yükseltme çabası içindedir."

### Card 3: "smart" tekniği
- **Title:** "smart" tekniği (h3) — with quotes
- **Body:** "ALİZE kendi operasyonel başarısını en üst düzeye taşımayı amaçlarken ihtiyaçlar sonucunda gelişen dünya teknolojilerini de takip etmektedir. Zaman, emek, para ve iş gücü kazanımı sağlayan modern dünya teknolojilerinden aldığı ilhamla uzun bir çalışmanın eseri olan kendi cam ve dış cephe yıkama (temizleme) sistemini kullanmaktadır..."

### Card 4: Eğitim Politikası
- **Title:** Eğitim Politikası (h3)
- **Body:** "Eğitim ve geliştirme, Şirketimizin temel stratejisinin bir parçasıdır..."

## Card Structure
Each card contains:
1. Icon container (SVG icon, light blue background)
2. Title (h3, font-semibold)
3. Body paragraph (text-sm)
4. Card has subtle border and shadow

## Icon Placeholders
Use simple SVG icons for each card (placeholder style):
- Outsourcing: handshake/partnership icon
- Kalite Politikası: certificate/badge icon
- "smart" tekniği: gear/settings icon
- Eğitim Politikası: book/education icon

## Technical Notes
- Static component, no interactivity needed
- No "use client" directive required
- Tailwind CSS for styling
- Consistent with existing component patterns in project
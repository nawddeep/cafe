# FORK & FIND – Foodie Club Website

## Design Guidelines

### Design References
- Modern foodie/culinary club aesthetic
- Flat design, sharp edges, no rounded corners, no box shadows
- Retro-meets-modern illustration style

### Color Palette
- Cream background: #F2EDE4
- Black: #1C1C1C
- White: #FFFFFF
- Accent (Terracotta): #D94F2B

### Typography
- Display: Bebas Neue (Google Fonts) - headings, hero, section titles
- Body: Inter (Google Fonts) - paragraphs, nav links, buttons
- Nav links: Inter, uppercase, 13px, letter-spacing 0.1em
- Section headings: Bebas Neue, ~80px
- Hero headline: Bebas Neue, ~120-160px desktop, ~72px mobile

### Key Component Styles
- Buttons: outlined, black border 2px, black text, no fill, Inter uppercase 14px. Hover: fills black, text turns cream
- Cards (Shop): black bg #1C1C1C, ~280x320px, centered content, hover scale(1.02)
- Marquee: black bg, white Bebas Neue text ~28px, pure CSS animation
- No border-radius anywhere (sharp edges)
- No box-shadows (flat design)
- Section padding: 80px top/bottom desktop, 48px mobile

### Images to Generate
1. **hero-chef-illustration.png** - Retro-style illustrated chef character holding a fork, warm colors, vintage poster aesthetic, full body, transparent-feel background (Style: cartoon/illustration)
2. **about-food-kitchen.jpg** - Beautiful artisan food spread on rustic wooden table, warm lighting, overhead shot, artisan bread, olive oil, herbs (Style: photorealistic)
3. **retro-food-tv.png** - Retro vintage TV set with food imagery on screen, illustrated style, warm tones, vintage kitchen decor aesthetic (Style: cartoon/illustration)
4. **services-illustration.png** - Illustrated scene of food service - chef preparing artisan dishes, vintage poster style, warm earthy tones (Style: cartoon/illustration)

---

## Development Tasks

### Files to Create (8 file limit - combining where needed)

1. **src/pages/Index.tsx** - Homepage with all sections composed together
2. **src/components/Navbar.tsx** - Sticky navbar with scroll transition + mobile hamburger overlay
3. **src/components/HeroSection.tsx** - Hero with large typography + chef illustration
4. **src/components/MarqueeTicker.tsx** - Pure CSS infinite scroll marquee (reusable)
5. **src/components/ShopSection.tsx** - Shop carousel with category cards + arrows
6. **src/components/HomeSections.tsx** - Combined: TaglineBanner + AboutSection + ServicesSection + EventsSection
7. **src/components/Footer.tsx** - Full footer with newsletter, contacts, legal links
8. **src/App.tsx** - Updated routing for all pages + sub-pages (stubbed)

### Additional files (config/styles):
- index.html - Update title
- src/index.css - Custom CSS for marquee animations, fonts, global styles
- tailwind.config.ts - Extended colors
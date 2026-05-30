Build a full Next.js 14 (App Router) landing page website for "Silico Feller" — a premium quantum chip company that designs, manufactures, and supplies quantum chips.

### Pages & Routes:
- / (Home)
- /products
- /pricing
- /blog
- /about
- /contact

### Tech Stack:
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- next/image (for all images)
- next/font (Google Fonts)
- shadcn/ui (optional components)

### Design Direction — "Cold Fusion Noir":
- Dark theme: near-black backgrounds (#050A0F, #0B1622), electric cyan (#00FFE0), and deep violet (#7C3AED)
- Typography: "Orbitron" for headings (futuristic), "DM Sans" for body
- Glassmorphism cards with subtle borders
- Animated particle/grid background on hero
- Smooth scroll + entrance animations via Framer Motion

### Page-by-Page Content:

**/ (Home)**
- Full-screen hero: tagline "The Architecture of Tomorrow's Computing", animated background, CTA buttons ("Explore Chips", "Get a Quote")
- Section: "What We Do" — 3 columns: Design / Manufacturing / Supply with icons
- Section: Featured Products (3 chip cards with realistic chip images from Unsplash)
- Section: Stats bar — "99.8% Yield Rate | 0.4nm Process | 200+ Enterprise Clients | ISO 9001 Certified"
- Section: Testimonials (2–3 quotes from enterprise clients)
- Section: CTA Banner — "Ready to Power the Quantum Era?" with contact button

**Products (/products)**
- Grid of 6 quantum chip product cards
- Each card: chip image, name, specs (qubits, coherence time, gate fidelity), "View Specs" button
- Filter tabs: All / Logic Chips / Memory / Interconnects

**Pricing (/pricing)**
- 3-tier pricing: Starter (Prototype), Scale (Production), Enterprise (Custom)
- Toggle: Monthly / Annual
- Feature comparison table below

**Blog (/blog)**
- Grid of 4 blog post cards: title, author, date, reading time, tag (Research / Industry / Tutorial)
- Use placeholder images from Unsplash (chip/circuit-related)

**About (/about)**
- Company mission paragraph
- Timeline: Founded 2019 → First chip tape-out 2021 → Series B 2023 → Global supply 2025
- Team section: 4 member cards with role and photo
- Certifications + partners logos row

**Contact (/contact)**
- Split layout: left side = form (Name, Email, Company, Message, Submit), right side = office address, phone, map placeholder
- Form validation with react-hook-form + zod

### Image Strategy:
- Use next/image with Unsplash URLs for all chip/circuit imagery
- Example Unsplash queries: "quantum chip", "microchip closeup", "circuit board macro", "semiconductor wafer"
- Use real Unsplash photo IDs for reliability

### Components to Create:
- Navbar (sticky, blur backdrop, mobile hamburger menu)
- Footer (links, social icons, copyright)
- ChipCard (reusable product card)
- BlogCard
- PricingCard
- AnimatedCounter (for stats)
- HeroBackground (particle grid animation with canvas or CSS)

### File/Folder Structure:
Follow Next.js 14 App Router conventions strictly. All pages in /app/, all reusable components in /components/, all types in /types/, all constants/data in /lib/data.ts.

Generate production-quality, fully typed TypeScript code. No placeholder "TODO" comments — implement everything.

📁 Full Project Structure
silico-feller/
├── app/
│   ├── layout.tsx              # Root layout (Navbar + Footer)
│   ├── page.tsx                # Home page
│   ├── globals.css             # Tailwind + custom CSS vars
│   ├── products/
│   │   └── page.tsx
│   ├── pricing/
│   │   └── page.tsx
│   ├── blog/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── WhatWeDo.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── StatsBar.tsx
│   │   ├── Testimonials.tsx
│   │   └── CTABanner.tsx
│   ├── products/
│   │   ├── ChipCard.tsx
│   │   └── FilterTabs.tsx
│   ├── pricing/
│   │   ├── PricingCard.tsx
│   │   └── PricingToggle.tsx
│   ├── blog/
│   │   └── BlogCard.tsx
│   ├── about/
│   │   ├── Timeline.tsx
│   │   └── TeamCard.tsx
│   ├── contact/
│   │   └── ContactForm.tsx
│   └── ui/
│       ├── AnimatedCounter.tsx
│       ├── GlassCard.tsx
│       ├── HeroBackground.tsx  # Particle canvas
│       └── SectionHeading.tsx
│
├── lib/
│   ├── data.ts                 # All static content/data
│   └── utils.ts                # cn() helper, formatters
│
├── types/
│   └── index.ts                # Product, BlogPost, TeamMember, etc.
│
├── public/
│   └── favicon.ico
│
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json

⚡ Key Dependencies to Install
bashnpx create-next-app@latest silico-feller --typescript --tailwind --app
cd silico-feller
npm install framer-motion react-hook-form zod @hookform/resolvers
npm install lucide-react clsx tailwind-merge
npx shadcn@latest init

🎨 Color Palette (paste into globals.css)
css:root {
  --bg-primary: #050A0F;
  --bg-secondary: #0B1622;
  --accent-cyan: #00FFE0;
  --accent-violet: #7C3AED;
  --text-primary: #F0F6FF;
  --text-muted: #6B8099;
  --glass-bg: rgba(11, 22, 34, 0.6);
  --glass-border: rgba(0, 255, 224, 0.15);
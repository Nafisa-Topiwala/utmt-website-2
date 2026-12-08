# UTMT Society — Website Redesign

> **Conceptual Redesign Notice:** This is a conceptual website redesign and academic/portfolio project for **Under The Mango Tree (UTMT) Society**. It is **not** the official UTMT Society website ([utmtsociety.org](https://www.utmtsociety.org/)).

---

## Project Overview

Under The Mango Tree (UTMT) Society is an Indian non-profit organisation working with smallholder and Adivasi farmers across Maharashtra, Gujarat, and Madhya Pradesh to promote sustainable, indigenous beekeeping (*Apis cerana indica* and *Trigona*) for rural livelihoods, agricultural pollination, and biodiversity conservation.

This repository contains a full-stack Next.js (App Router) conceptual redesign built to present UTMT Society's mission, state programmes, field stories, media coverage, governance reports, and a test-mode donation experience in a warm, editorial, human-centred web interface.

---

## Purpose of the Redesign

- **Editorial Clarity:** Organise dense programme, impact, and governance information into scannable, story-led layouts tailored for donors, partner NGOs, and community stakeholders.
- **Visual Cohesion:** Establish a unified brand system rooted in UTMT Society's agricultural and ecological identity while keeping photography and farmer voices at the forefront.
- **Modern Web Performance:** Deliver responsive layouts, optimised AVIF/WebP imagery, accessible keyboard navigation, and smooth scroll-driven storytelling using Next.js App Router and CSS Modules.

---

## Design Approach

- **Palette & Atmosphere:** Deep botanical forest green (`#293e1c`), warm ivory/cream paper surfaces (`#faf5e9`), muted olive accents, honey gold (`#ffb600`), and subtle desaturated slate-blue highlights.
- **Typography:** Editorial serif display headings paired with **Lato** for clean, legible body copy and structured data.
- **Organic Brand Language:** Signature diagonal-cut card silhouettes (`utmt-silhouette.svg` and SVG `clipPath` shapes), layered organic wave transitions between sections, and understated honey, botanical-green, and muted-blue accent dots around photographic compositions.

---

## Key Website Features

- **Homepage (`/`):** Full-bleed hero, Purpose / Indigenous Bees section, scroll-driven *Growing Together, Naturally* approach timeline, and an interactive *Our Donors* marquee with smooth wave footer transition.
- **About Us (`/about-us/our-story`, `/about-us/our-team`):** Editorial story timeline (*How It All Began*), four-pillar *How We Work* signature cards, *Why Indigenous Bees?* impact highlights, team carousel, and governance details.
- **Our Programmes (`/our-programmes`):** Interactive state-level programme explorer covering **Gujarat**, **Maharashtra**, and **Madhya Pradesh** with dedicated visual maps and impact metrics.
- **Case Studies (`/case-studies`):** Interactive *Stories of Change* carousel featuring farmer stories across Maharashtra, Gujarat, and Madhya Pradesh, plus full individual case study views.
- **Blog (`/blog`, `/blog/[slug]`):** Field stories carousel and long-form editorial articles with reading progress indicator.
- **Media & Reports (`/media`, `/reports/annual-reports`, `/reports/fcra-reports`, `/reports/registrations`):** Press coverage, awards accordion, annual reports, FCRA filings, and registration directory.
- **Contact Us (`/contact-us`) & Donate Now (`/donate-now`):** Inquiry details and an academic **Razorpay Test Mode** (`rzp_test_...`) donation checkout sandbox with local receipt generation.

---

## Technology Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/) (strict mode)
- **Styling:** CSS Modules + Global CSS Custom Properties
- **Payments Sandbox:** Razorpay Node SDK (Test Mode only)

---

## Project Folder Structure

```text
utmt-website/
├── public/
│   ├── images/
│   │   ├── about/            # Our Story hero, timeline, pillars, and team story photos
│   │   ├── case-studies/     # cs-01..cs-06 card portraits, original backups, and heroes
│   │   ├── contact/          # Contact page photography
│   │   ├── donate/           # Donation cause cards
│   │   ├── donors/           # Partner and donor organisation logos
│   │   ├── media/            # Awards and press coverage imagery
│   │   ├── programmes/       # State maps & visuals (gujarat, maharashtra, madhya-pradesh)
│   │   ├── purpose/          # Indigenous bee reference photography
│   │   └── team/             # Team member portraits
│   └── shapes/               # Signature UTMT SVG silhouettes & state maps
├── src/
│   ├── app/                  # App Router pages, global styles (globals.css), and API routes
│   │   ├── about-us/         # /about-us/our-story, /about-us/our-team
│   │   ├── api/donations/    # Razorpay Test Mode order, verification, status, and receipt APIs
│   │   ├── blog/             # /blog and /blog/[slug]
│   │   ├── case-studies/     # /case-studies
│   │   ├── contact-us/       # /contact-us
│   │   ├── donate-now/       # /donate-now
│   │   ├── media/            # /media
│   │   ├── our-programmes/   # /our-programmes
│   │   └── reports/          # /reports/{annual-reports,fcra-reports,registrations}
│   ├── assets/images/        # Statically imported images (blog, brand, footer, home)
│   ├── components/
│   │   ├── blog/             # Blog article components
│   │   ├── icons/            # Custom SVG icon sets (Icon, CaseStudyIcon, ProgrammeIcon, LeafSprig)
│   │   ├── motion/           # ScrollDepth, Parallax, RevealObserver, ReadingProgress
│   │   ├── sections/         # Page sections, Navbar, Footer, Carousels, and Views
│   │   └── ui/               # Reusable primitives (Button, Eyebrow, PhotoAccents, Wave/Curve transitions)
│   ├── content/              # Structured typed content modules (home, team, programmes, caseStudies, blog, etc.)
│   └── lib/                  # Utilities (motion helpers, Razorpay test-mode helpers, donations store)
├── .env.example              # Environment variable template (Razorpay Test Mode keys)
├── .gitignore
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `18.18+` (or `20+` recommended)
- **npm** (bundled with Node.js)

### Installation

```bash
git clone <your-repository-url>
cd utmt-website
npm install
```

*(Optional)* To test the Razorpay Test Mode donation flow locally, copy `.env.example` to `.env.local` and add **Test Mode** (`rzp_test_...`) credentials:

```bash
cp .env.example .env.local
```

> Only `rzp_test_...` keys are accepted by `src/lib/razorpay.ts`; live-mode keys are rejected by design.

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Type Checking & Production Build

```bash
npm run typecheck
npm run build
npm run start
```

---

## Asset Acknowledgements

- **Original UTMT Society Imagery & Content:** Field photographs, farmer stories, partner logos, and programme information are credited to **Under The Mango Tree (UTMT) Society** ([utmtsociety.org](https://www.utmtsociety.org/)).
- **Prototype Reconstructions:** Selected case study carousel portraits (`card-portrait.jpg`) are AI-assisted high-resolution reconstructions kept alongside the original documentary photographs (`card.jpg`) for prototype review only; public publication requires UTMT Society approval.
- **Disclaimer:** This project is an independent conceptual redesign created for design portfolio and academic purposes and is not affiliated with or endorsed as the official live site of UTMT Society.

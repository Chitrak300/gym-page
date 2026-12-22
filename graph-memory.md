# Graph Memory — SN Fitness Page

## Project Overview

**Project Name:** SN Fitness  
**Product Name:** SN Fitness Page  
**Path:** `C:\Users\chitrak\OneDrive\Desktop\SN FITNESS\gym-page`  
**Type:** Single-page marketing website for a gym (React + Vite)  
**Status:** Active development — core features complete, production-ready build available  
**Last Updated:** 2026-12-22

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | React | ^18.2.0 | UI library |
| Build Tool | Vite | ^5.0.0 | Dev server & bundler |
| Plugin | @vitejs/plugin-react | ^4.7.0 | React HMR & JSX transform |
| CSS | Custom CSS (index.css + styles.css) | — | Styling |
| Icons | Inline SVGs | — | All iconography |
| PDF Generation | jspdf | ^2.5.2 | Membership card PDF export |
| QR Codes | qrcode | ^1.5.4 | Member verification QR codes |
| Deployment | Vercel | — | Hosting (`vercel` config present) |
| Backend | Google Apps Script (Web App) | — | Form submission endpoint |

### Runtime Dependencies
- `@babel/core`, `@babel/types`, `canvg`, `jspdf`, `qrcode`, `react`, `react-dom`

### Dev Dependencies
- `@vitejs/plugin-react`, `vite`

### Fonts (loaded from Google Fonts in `index.html`)
- `Bebas Neue` — display headings
- `Inter` (400, 500, 600, 700) — body text

### Ports / Config
- Dev server port: `3000` (`vite.config.js`)
- Build output: `dist/`
- No `.env` present yet — only `.env.example` with `PORT=3000`

## File Structure

```
gym-page/
├── index.html                # Entry HTML, loads React app, Google Fonts
├── script.js                 # Legacy vanilla JS (BMI, counters, reveal, scroll) — unused by React build
├── styles.css                # Full stylesheet (2041 lines) — dark theme, components, responsive
├── vite.config.js            # Vite config (React plugin, port 3000, manualChunks)
├── .env.example              # PORT=3000
├── .gitignore
├── .vercelignore
├── README.md                 # Stub ("# gym-page")
├── package.json
├── public/
│   ├── favicon.svg
│   └── images/               # Hero bg + gallery + trainer images (referenced as /images/*.jpg)
└── src/
    ├── main.jsx              # ReactDOM entry, renders <App />
    ├── index.css             # Main CSS import + dark design tokens
    ├── App.jsx               # Single-file React app (1042 lines) — all components + data
    └── utils/
        └── generateMembershipCard.js  # PDF card generator (jspdf + qrcode)
```

## Data (Hardcoded in `src/App.jsx`)

### Membership Plans (`PLANS`)
| Plan | Price | Tagline | Featured | Key Features |
|------|-------|---------|----------|--------------|
| Basic | ₹1,999/mo | Perfect for beginners | No | Gym floor, basic equipment, locker, WiFi |
| Pro | ₹3,999/mo | For serious athletes | **Yes** (Most Popular) | Everything in Basic + group classes, 2 PT sessions, nutrition, sauna |
| Elite | ₹6,999/mo | The ultimate experience | No | Everything in Pro + unlimited PT, custom meals, spa, VIP lounge, priority booking, guest passes |

### Trainers (`TRAINERS`) — 4 trainers
1. Marcus Johnson — Strength & Conditioning
2. Sarah Rodriguez — HIIT & Cardio
3. David Kim — Yoga & Mobility
4. Aisha Williams — Nutrition & Weight Loss

### Gallery (`GALLERY`) — 8 images (2 marked `wide: true`)

### Time Slots (`TIME_SLOTS`) — 16 slots, 06:00–22:00 hourly

### Trainer Durations (`TRAINER_DURATIONS`) — 1–12 months

## Features

### 1. Navigation
- Fixed glassmorphism navbar with blur background
- Logo (dumbbell icon + "SN Fitness")
- Links: Home, Membership, Trainers, Gallery, BMI Calculator
- Join Now CTA button
- Hamburger menu on mobile
- Scroll state changes navbar appearance
- Active link highlighting on scroll

### 2. Hero Section
- Full-height background image with radial gradient overlays
- Animated counter stats (5000+ Active Members, 25+ Expert Trainers, 150+ Weekly Classes) using IntersectionObserver + requestAnimationFrame
- CTA buttons: View Plans, Calculate BMI, Visit Booking
- Scroll indicator

### 3. Membership / Pricing
- 3 plan cards (Basic, Pro, Elite) with feature checklists
- Featured badge on Pro plan
- Check/cross icons for included/excluded features
- "Get Started" button opens Join Modal with preselected price

### 4. Trainers
- Grid of trainer cards with photos, specialty, bio, social links
- Social buttons: Instagram, Facebook, WhatsApp, Phone (color-specific hover states)

### 5. Gallery
- Horizontal scroll slider with snap points
- Left/right nav buttons
- Lightbox with prev/next, keyboard nav (Escape/arrows), touch swipe
- Caption with image counter

### 6. BMI Calculator
- Metric / Imperial unit toggle
- Age, height, weight inputs with validation
- Gauge chart (SVG arc with gradient, rotating needle)
- Category display: Underweight / Normal / Overweight / Obese with color coding
- BMI scale legend

### 7. Booking Modal
- Form: Name, Phone (10 digits), Email, Date, Time slot
- Sunday closure validation (alert)
- Submits to Google Apps Script via `fetch` with `mode: 'no-cors'`
- Loading → Success / Error screens

### 8. Join Modal (Membership Signup)
- Form: Name, Phone, Email, Plan (Basic/Pro/Elite), Months (1–12)
- Personal Trainer toggle (+₹2,000/mo)
- Custom select dropdown for trainer duration
- Real-time cost summary (Plan cost + Trainer cost + Total)
- Member ID generation: `IF-YYMMDD-RRR`
- Submits to same Google Apps Script endpoint
- Success screen shows digital membership card with:
  - Member details table
  - Payment & Membership status badges (PENDING)
  - Download Membership Card button (PDF)
  - Contact Gym on WhatsApp button
  - Back to Website button

### 9. Digital Membership Card (PDF)
- Generated client-side via `jspdf` + `qrcode`
- Two pages: Front (member info, plan, duration, status) + Back (member details, QR code)
- QR code encodes Member ID for verification
- Saved as `SN Fitness-Membership-<MemberID>.pdf`

### 10. Social Float
- Fixed floating action button (top-right)
- Expands to show WhatsApp, Instagram, Facebook, Call Us
- Color-coded per platform

### 11. Footer
- Brand info, quick links, hours (Mon–Sat 6AM–10PM, Sunday closed), contact
- Copyright 2026 SN Fitness

### 12. Responsive Design
- Breakpoints: 768px (tablet), 480px (phone), 360px (very small)
- Mobile: single-column plans, hamburger menu, stacked forms

### 13. Scroll Reveal Animation
- `useScrollReveal` hook: IntersectionObserver fades in `.plan-card, .trainer-card, .section-header, .bmi-form-card, .bmi-result-card` on scroll

## UI Design System

### Design Tokens (`:root` in `index.css` / `styles.css`)

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#0a0a0a` | Body background |
| `--bg-secondary` | `#111111` | Section backgrounds (Membership, BMI) |
| `--bg-card` | `#1a1a1a` | Card surfaces |
| `--text-primary` | `#f5f5f5` | Primary text |
| `--text-secondary` | `#a0a0a0` | Secondary text |
| `--text-muted` | `#666` | Muted text |
| `--accent` | `#e63946` | Primary brand red (buttons, links, badges) |
| `--accent-hover` | `#c1121f` | Accent hover state |
| `--accent-glow` | `rgba(230,57,70,0.3)` | Button glow shadow |
| `--green` | `#22c55e` | Success / Underweight BMI |
| `--yellow` | `#eab308` | Warning / Overweight BMI |
| `--red` | `#ef4444` | Error / Obese BMI |
| `--border` | `#2a2a2a` | Card borders |
| `--radius` | `12px` | Standard border radius |
| `--radius-sm` | `8px` | Small border radius |
| `--transition` | `0.3s ease` | Standard transition |
| `--font-display` | `Bebas Neue` | Headings / display text |
| `--font-body` | `Inter` | Body text |

### Visual Style
- Dark theme (near-black background)
- Glassmorphism navbar with backdrop-filter blur
- Rounded corners (12px cards, 50px pills)
- Red accent color (`#e63946`) throughout
- Smooth transitions and hover transforms
- Scroll-reveal animations
- Circular social float button

## External Integrations

### Google Apps Script (Form Backend)
**URL:** `https://script.google.com/macros/s/AKfycbxC11_21w3C59L61aiHFQVDukxJs5afit9PCLdt0iMPUWNR3gnonq5rB9BFDWaNqzKP/exec`

Used by both `BookingModal` and `JoinModal`:
- Method: `POST`
- Mode: `no-cors` (fire-and-forget, no response reading)
- Headers: `Content-Type: application/json`
- Payload: JSON with booking or membership data

**Note:** Because `mode: 'no-cors'` is used, the app cannot read the response. Success is assumed if no network error is thrown. This is a known limitation.

### Images
- Referenced from `/images/` (public folder)
- Hero: `/images/hero-bg.jpg` (preloaded in `index.html`)
- Trainers: `/images/trainer1.jpg` through `trainer4.jpg` (placeholders, currently `#`)
- Gallery: `/images/gallery1.jpg` through `gallery8.jpg`

## Current Status

- ✅ All UI sections implemented (Hero, Membership, Trainers, Gallery, BMI, Footer)
- ✅ Booking modal with form validation
- ✅ Join modal with cost calculation, trainer add-on, custom select
- ✅ Digital membership card PDF generation with QR code
- ✅ Social float component
- ✅ Responsive design (3 breakpoints)
- ✅ Scroll reveal animations
- ✅ Vite dev server on port 3000
- ✅ Production build (`vite build`) outputs to `dist/`
- ❌ No backend database — form submissions go to Google Apps Script (fire-and-forget)
- ❌ No authentication / user accounts
- ❌ No real-time data fetching — all content hardcoded in `App.jsx`
- ❌ No test suite configured
- ❌ No linting configured (esbuild allowed in `allowScripts`)
- ❌ `.env` not created (only `.env.example`)

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start dev server (port 3000)
npm run build      # Production build to dist/
npm run preview    # Preview production build
```

## Rules of Graph Memory (for AI agents and coders)

### 1. This file is the single source of truth
`graph-memory.md` must be read before any work on this project. It contains the full project context. Do not ask the user for project details that are documented here.

### 2. Update this file after every change
Whenever you add, modify, or remove:
- A feature, component, or section
- A dependency or tech stack item
- A data constant (plans, trainers, gallery, time slots)
- A CSS token or design rule
- An integration endpoint
- A bug fix or refactor

**Append a changelog entry below** with: date, what changed, file(s) affected, and impact.

### 3. Code conventions to follow
- **Single-file component pattern:** `src/App.jsx` contains all components. New components should be added to `App.jsx` unless they grow large enough to warrant extraction to `src/components/`.
- **CSS:** Two stylesheets exist — `index.css` (imported in `main.jsx`, contains design tokens + component styles) and `styles.css` (duplicate/standalone, 2041 lines). Prefer editing `index.css` as it's the one actually imported. `styles.css` appears to be a legacy/duplicate.
- **Dark theme:** Always use CSS variables (`var(--accent)`, `var(--bg-card)`, etc.) — never hardcode colors.
- **Fonts:** Headings use `Bebas Neue`, body uses `Inter`.
- **Accent color:** `#e63946` (red) is the brand accent. Use for CTAs, badges, active states.
- **No comments in code:** Per project convention, do not add comments to JSX/CSS files unless explicitly asked.
- **SVG icons:** All icons are inline SVG components, not icon libraries.

### 4. Data editing rules
- Plans, trainers, gallery, time slots, and trainer durations are hardcoded constants at the top of `App.jsx`.
- To add a plan: add to `PLANS` array, update `planMap` in `JoinModal` if price is new.
- To add a trainer: add to `TRAINERS` array with photo path `/images/trainerX.jpg`.
- Prices are in INR (₹). Format with `toLocaleString('en-IN')`.

### 5. Form submission rules
- Both modals POST to the same Google Apps Script URL with `mode: 'no-cors'`.
- Do not expect response data — treat submission as fire-and-forget.
- Always show loading → success/error states.
- Validate phone as exactly 10 digits, email with regex.

### 6. Membership card generation
- Uses `src/utils/generateMembershipCard.js` (jspdf + qrcode).
- Card size: 85.6mm × 54mm (standard ID card), landscape.
- Two pages: front + back. QR code on back encodes Member ID.
- Member ID format: `IF-YYMMDD-RRR` (e.g., `IF-261222-042`).
- Trainer cost: ₹2,000/month (constant `TRAINER_COST` in `JoinModal`).

### 7. Responsive breakpoints
- 768px: tablet
- 480px: small phone
- 360px: very small phone

### 8. Section IDs (for anchor navigation)
- `#home` — Hero
- `#membership` — Pricing
- `#trainers` — Trainers
- `#gallery` — Gallery
- `#bmi` — BMI Calculator

### 9. Before starting work
1. Read `graph-memory.md` fully
2. Run `npm install` if dependencies changed
3. Run `npm run dev` to verify locally
4. After changes, update this file's changelog
5. Do not commit unless explicitly asked by the user

---

## Changelog

| Date | Change | File(s) | Impact |
|------|--------|---------|--------|
| 2026-12-22 | Replaced default blue button focus outline with custom red accent focus ring (`--accent-glow`) via `:focus-visible` on `.btn` | `src/index.css`, `styles.css` | Blue highlight on button click removed; keyboard focus still visible with brand-colored ring |
| 2026-12-22 | Renamed gym from "IronForge Gym" to "SN Fitness" across App.jsx, generateMembershipCard.js, index.html | `src/App.jsx`, `src/utils/generateMembershipCard.js`, `index.html`, `graph-memory.md` | Brand name updated everywhere (logo, hero, footer, modals, PDF, meta tags) |
| 2026-12-22 | Initial graph-memory.md created | `graph-memory.md` | Project documentation established |

---

*This file is the project memory. Keep it updated. Any agent or coder working on this project should read it first.*
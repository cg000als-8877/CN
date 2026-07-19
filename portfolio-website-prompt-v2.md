# Portfolio Website Build Prompt v2 — Explicit / Anti-Generic Version

Why v1 came out generic: AI builders default to safe templates when given mood-words like "modern" or "aesthetic" without technical specifics. This version replaces every vague instruction with an exact technique, library, or number so the builder has no generic fallback to reach for.

Paste this in as one prompt. If it still simplifies, say: **"Do not simplify or omit any section below. Implement every animation and shape exactly as specified."**

---

## PROMPT START

Build a single-page portfolio website. Use React + Tailwind CSS + Framer Motion for animation (or GSAP + ScrollTrigger if React isn't available — do NOT use plain CSS transitions only, they are not enough). This must be a distinctive, custom-built layout — explicitly avoid generic centered-text-on-white-card templates, avoid stock Bootstrap-style cards, avoid default sans-serif-everything typography.

### Design System (use exactly)
- Background: `#0B0F14` (near-black navy), secondary surface `#12181F`
- Accent color: `#C9A24B` (muted gold) for highlights, underlines, borders, icons
- Secondary accent: `#5FBFB3` (muted teal) used sparingly for hover states
- Heading font: "Fraunces" (serif, variable weight, use weight 600-900) via Google Fonts
- Body font: "Inter", weights 400/500
- Base type scale: hero name 96px desktop / 48px mobile; section headings 40px; body 16-18px
- Border radius: 0px on large panels (sharp, editorial), 999px only on pills/badges — do NOT round everything uniformly, that reads generic
- Add visible grain/noise texture overlay at 3-5% opacity across the whole page background (CSS or SVG turbulence filter) for a premium, non-flat feel

### Custom Shapes (required — this is what makes it look designed, not templated)
- In the hero, render an SVG abstract "woven thread" motif: 4-6 overlapping curved bezier lines crossing the right third of the screen, stroke width 1-2px, color gold at 30% opacity, animated with a slow (20s) infinite path-drawing / dash-offset animation
- Use at least one large soft-edged blob shape (organic SVG blob, not a circle) behind the profile photo, in a radial gradient from teal to transparent, blurred (`filter: blur(80px)`), slowly drifting position with a 15s ease-in-out loop
- Section dividers should NOT be straight horizontal lines — use a subtle angled clip-path (`clip-path: polygon(...)`) or a thin gold gradient line that fades at both ends

### Required Animations (name each one explicitly, implement all)
1. Hero name: letters animate in with a staggered fade+rise (Framer Motion `staggerChildren`, 0.03s delay per letter)
2. Stats counters: animate from 0 to final number when scrolled into view (use `framer-motion useInView` + a count-up function), duration 1.5s, ease-out
3. Timeline entries: each slides in from alternating left/right with fade, triggered on scroll (`whileInView`), 0.6s duration, 15% stagger between siblings
4. Brand marquee: infinite horizontal auto-scroll (CSS `@keyframes` translateX loop, 40s linear, pause on hover)
5. Skill cards: on hover, lift `translateY(-6px)`, add gold border glow (`box-shadow: 0 0 20px rgba(201,162,75,0.4)`), 0.3s ease
6. Nav bar: background goes from transparent to `#0B0F14` with backdrop-blur(12px) after 80px scroll
7. Scroll progress: thin 2px gold bar fixed at top of viewport showing scroll percentage

### Sections (in order) — full content

**1. Hero** — full viewport height, woven-thread SVG motif + drifting blob as described above.
- Headline: "Chiranjib Nandi"
- Subtitle directly under: "Senior Merchandiser · Byzid Apparels Ltd."
- Tagline: "12+ Years Driving Knit & Woven Excellence — From Development to Delivery."
- Circular profile photo (240px), placed over/beside the blob shape, thin 2px gold ring border
- Scroll-down indicator: small chevron with continuous 1.5s bounce animation

**2. Impact Stats strip** — 4-column grid (2-column mobile), count-up animation per stat:
- "12+ Years Experience"
- "20+ International Buyers Handled"
- "4 Companies — Full Order-Cycle Ownership"
- "100% On-Time Shipment Focus"

**3. About / Summary**
"Senior Merchandising Professional with 12+ years of experience across the Knit & Woven garments industry — specializing in buyer sourcing, costing, order execution, T&A management, product development, and production follow-up. Trusted by leading international buyers to deliver on-time shipments while protecting profit margin."
Layout: text on left (60%), a secondary smaller abstract SVG shape on right (40%) — not centered plain text block.

**4. Experience Timeline** — vertical line down the center (desktop) with alternating left/right cards, connecting dot markers in gold that pulse subtly when in view:
- **Sr. Merchandiser — Byzid Apparels Ltd.** | May 2021 – Present
  - Handle multiple international buyers and manage full order cycle from development to shipment.
  - Lead merchandising team; coordinate with production, QA & commercial teams.
  - Prepare costing sheets and negotiate pricing to maintain profit margin.
  - Ensure on-time shipment per approved T&A plan.
- **Merchandiser — Maruko Trading Ltd.** | March 2018 – April 2021
  - Managed order execution, costing, and production follow-up.
  - Coordinated with factories to ensure quality and timely shipment.
  - Maintained T&A plan and monitored production status.
- **Assistant Merchandiser — FabricarTex** | May 2016 – February 2018
  - Handled order follow-up and sample development.
  - Ensured on-time shipment and buyer communication.
- **Trainee Merchandiser — Ambia Apparels Ltd.** | February 2014 – April 2016
  - Assisted in sample development and materials follow-up.
  - Coordinated with factory for in-house production updates.

**5. Brands & Buyers Worked With** — infinite auto-scroll marquee (two rows scrolling opposite directions for visual interest), styled as gold-bordered pill badges on dark surface:
LIDL, LEE, J.C. Penney, K-Mart, Sears, True Religion, PEPCO, Joe's, 7FAM, DKNY, 5 Star Apparel, Oxbow, Toshiba, Weatherproof, Buffalo, Aeropostale, TJ Maxx, Whispering Smith, INC0, Samsung, Q4 Design.
Heading: "Trusted by Leading Global Brands."

**6. Education** — 3 cards in a row (stack on mobile), thin gold top border, hover lift:
- EMBA (Marketing) — Chittagong University, 2017
- Master's — National University, 2013
- Honors — National University, 2012

**7. Core Expertise** — 8-item responsive grid, icon + label, hover glow per item 5 above:
Buyer Communication & Negotiation · Costing & Margin Analysis · Order Execution & T&A Planning · Product Development · Fabric & Trim Sourcing · Production Follow-up & Shipment Coordination · ERP Systems · Advanced Microsoft Excel

**8. Contact / Footer**
- "Let's Connect" heading, large scale, centered
- Email: knitwoven89@gmail.com (mailto link, underline-on-hover animated from left)
- Phone: +880 18137-85662
- Location: Chattogram, Bangladesh
- Minimal footer line with name + copyright

### Explicit Constraints
- Do NOT use default Bootstrap/Material component styling
- Do NOT center every section — vary alignment (left-aligned headings, asymmetric grids) per section as specified above
- Do NOT skip any animation listed — implement all 7
- Fully responsive: test mental breakpoints at 375px, 768px, 1440px
- Semantic HTML, sufficient contrast for accessibility despite dark theme

## PROMPT END

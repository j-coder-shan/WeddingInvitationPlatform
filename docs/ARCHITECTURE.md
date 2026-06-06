<![CDATA[# 🏗 WedLanka — Technical Architecture

This document provides a detailed technical overview of the WedLanka platform architecture, design decisions, and implementation details.

---

## Table of Contents

- [System Overview](#system-overview)
- [Architecture Diagram](#architecture-diagram)
- [Technology Decisions](#technology-decisions)
- [Design System](#design-system)
- [Page Architecture](#page-architecture)
- [Component Structure](#component-structure)
- [Data Flow](#data-flow)
- [Static Prototype Reference](#static-prototype-reference)

---

## System Overview

WedLanka is a **Next.js 16** application using the **App Router** pattern. The platform serves three main user types:

| User Type | Access | Key Functions |
|-----------|--------|---------------|
| **Guest** | Public | View invitations, submit RSVP, leave wishes |
| **Couple** | Authenticated | Order invitations, manage RSVP, view dashboard |
| **Admin** | Authenticated (elevated) | Manage orders, templates, customers, analytics |

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                      Client (Browser)                    │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌────────┐ │
│  │  Landing  │  │ Templates │  │  Order   │  │ Invite │ │
│  │   Page    │  │  Gallery  │  │  Wizard  │  │  Page  │ │
│  └──────────┘  └───────────┘  └──────────┘  └────────┘ │
│  ┌──────────────────────┐  ┌──────────────────────────┐ │
│  │  Customer Dashboard  │  │    Admin Dashboard       │ │
│  └──────────────────────┘  └──────────────────────────┘ │
└────────────────────────┬────────────────────────────────┘
                         │
                    Next.js App Router
                    (Server Components + Client Components)
                         │
              ┌──────────┴──────────┐
              │   API Routes        │
              │   /api/rsvp         │
              │   /api/orders       │
              │   /api/invitations  │
              │   /api/admin        │
              └──────────┬──────────┘
                         │
              ┌──────────┴──────────┐
              │     Database        │
              │   (To be decided)   │
              └─────────────────────┘
```

---

## Technology Decisions

### Why Next.js 16 (App Router)?
- **Server Components** — Faster initial page loads for invitation pages (SEO-critical)
- **File-based Routing** — Clean URL structure (`/invite/[slug]`, `/dashboard`, `/admin`)
- **Image Optimization** — Automatic image optimization for wedding photos
- **Font Optimization** — Built-in Google Fonts loading for our 4 font families
- **Static Generation** — Invitation pages can be statically generated for performance

### Why Tailwind CSS 4?
- **Utility-first** — Rapid UI development with consistent design tokens
- **PostCSS Integration** — Works alongside our custom CSS design system
- **JIT Mode** — Only generates used classes for minimal CSS bundle

### Why TypeScript?
- **Type Safety** — Prevents common bugs in form handling, API calls, and data flow
- **Developer Experience** — Better IDE support with autocomplete and error detection
- **Maintainability** — Self-documenting code through type definitions

---

## Design System

### CSS Custom Properties Architecture

The design system is defined in `src/app/globals.css` using CSS custom properties organized into categories:

```
:root {
  /* Colors */
  --gold, --gold-light, --gold-dark        → Primary palette
  --crimson, --crimson-dark, --crimson-mid  → Secondary palette
  --ivory, --ivory-dark                     → Light mode
  --dark, --dark-surface, --dark-card       → Dark mode surfaces
  --text-dark, --text-medium, --text-light  → Typography
  --glass, --glass-border, --glass-hover    → Glassmorphism

  /* Semantic Colors */
  --green, --red, --yellow, --blue          → Status indicators

  /* Gradients */
  --gradient-hero, --gradient-gold, --gradient-crimson

  /* Spacing & Shape */
  --radius-sm/md/lg/xl                      → Border radii
  --sidebar-w, --topbar-h                   → Layout dimensions

  /* Effects */
  --shadow-gold, --shadow-crimson, --shadow-dark
  --transition                              → Default easing
}
```

### Component Classes

| Class | Purpose |
|-------|---------|
| `.glass-card` | Glassmorphism card with blur backdrop |
| `.btn-gold` | Primary CTA with gold gradient |
| `.btn-outline` | Secondary action with gold border |
| `.btn-crimson` | Accent action with crimson gradient |
| `.btn-whatsapp` | WhatsApp-branded sharing button |
| `.badge-*` | Status badges (green, red, yellow, blue, gold) |
| `.section-label` | Uppercase label with decorative lines |
| `.section-title` | Responsive heading with gold `<span>` highlight |
| `.grain-overlay` | SVG noise texture for premium feel |

### Animation System

```
Scroll Reveal:
  .reveal        → Fade up (translateY: 40px → 0)
  .reveal-left   → Slide from left (translateX: -60px → 0)
  .reveal-right  → Slide from right (translateX: 60px → 0)
  .reveal-scale  → Scale in (0.9 → 1.0)

Stagger Delays:
  .delay-1 through .delay-6 (0.1s increments)

Keyframes:
  fadeInUp, fadeInDown, fadeIn → Entrance animations
  pulse, bounce               → Attention animations
  floatRings                  → Decorative floating effect
  shimmer                     → Background shimmer effect
```

---

## Page Architecture

### Public Pages

#### Landing Page (`/`)
```
├── Navigation (fixed, scroll-aware)
├── Hero Section
│   ├── Canvas particle animation (bokeh)
│   ├── Floating wedding rings SVG
│   ├── Bilingual title (EN/Sinhala toggle)
│   └── CTAs: Browse Templates / See Live Demo
├── Stats Bar (animated counters)
├── Featured Templates (6 cards)
├── How It Works (4-step process)
├── Sample Preview (3D card + feature list)
├── Features Grid (9 feature cards)
├── Pricing (4 tiers: Basic → Luxury)
├── Testimonials (3 cards)
├── FAQ (6 accordion items)
├── Contact / CTA Section
└── Footer
```

#### Template Gallery (`/templates`)
```
├── Navigation
├── Hero / Search Header
├── Category Filters
├── Template Grid
│   └── Template Card × N
│       ├── Preview thumbnail
│       ├── Category badge
│       ├── Price
│       └── Hover overlay with CTA
└── Footer
```

#### Order Form (`/order`)
```
├── Progress Bar (5 steps)
├── Step 1: Choose Template
├── Step 2: Wedding Details
│   ├── Bride & Groom names (EN + Sinhala)
│   ├── Wedding date, ceremony time
│   └── Nekath time, reception time
├── Step 3: Venue Details
│   ├── Ceremony venue (name, city, address, maps link)
│   └── Reception venue (same/different toggle)
├── Step 4: Customize
│   ├── Language selection
│   ├── Color theme picker (5 themes)
│   ├── Personal message (300 char)
│   ├── Dress code
│   └── Photo uploads (bride, groom, couple, gallery)
├── Step 5: Review & Submit
│   ├── Order summary
│   ├── Bank transfer details
│   └── Terms & conditions
└── Success Screen (confetti animation)
```

#### Invitation Page (`/invite/[slug]`)
```
├── Animated envelope entrance
├── Couple names & wedding date
├── Event schedule / timeline
├── Countdown timer
├── Venue with Google Maps embed
├── RSVP form
├── Guest wishes board
├── Photo gallery
└── Background music (optional)
```

### Authenticated Pages

#### Customer Dashboard (`/dashboard`)
```
├── Sidebar Navigation
│   ├── Overview
│   ├── My Invitation
│   ├── RSVP Tracker
│   ├── Guest Wishes
│   ├── Share Invitation
│   └── Settings
├── Topbar (notifications, profile)
└── Content Area (page-specific)
```

#### Admin Dashboard (`/admin`)
```
├── Sidebar Navigation
│   ├── Dashboard (KPIs, charts)
│   ├── Orders (with pending badge)
│   ├── Invitations
│   ├── Templates
│   ├── Customers
│   ├── Messages (with unread badge)
│   └── Settings
├── Topbar (notifications, profile)
└── Content Area (page-specific)
```

---

## Component Structure

### Planned Shared Components

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Fixed navigation with scroll state
│   │   ├── Footer.tsx          # Site footer with links
│   │   ├── Sidebar.tsx         # Dashboard sidebar navigation
│   │   └── Topbar.tsx          # Dashboard top bar
│   │
│   ├── ui/
│   │   ├── Button.tsx          # btn-gold, btn-outline, etc.
│   │   ├── GlassCard.tsx       # Glassmorphism card
│   │   ├── Badge.tsx           # Status badge
│   │   ├── Accordion.tsx       # FAQ accordion
│   │   └── Toast.tsx           # Toast notification
│   │
│   ├── sections/
│   │   ├── Hero.tsx            # Landing hero with particles
│   │   ├── StatsBar.tsx        # Animated counter stats
│   │   ├── Pricing.tsx         # Pricing tier cards
│   │   ├── Testimonials.tsx    # Testimonial carousel
│   │   └── FAQ.tsx             # FAQ accordion section
│   │
│   ├── invitation/
│   │   ├── Countdown.tsx       # Wedding countdown timer
│   │   ├── RSVPForm.tsx        # RSVP submission form
│   │   ├── WishesBoard.tsx     # Guest wishes display
│   │   └── PhotoGallery.tsx    # Photo gallery grid
│   │
│   └── dashboard/
│       ├── StatsGrid.tsx       # KPI stat cards
│       ├── RSVPTable.tsx       # RSVP tracking table
│       └── RevenueChart.tsx    # Revenue bar chart
```

---

## Data Flow

### Order Flow
```
1. Guest browses templates → selects template
2. Guest fills multi-step order form
3. Order submitted → reference number generated
4. Admin reviews order in admin dashboard
5. Admin creates invitation → publishes
6. Couple receives invitation link
7. Couple manages via customer dashboard
```

### RSVP Flow
```
1. Guest receives invitation link (WhatsApp/Facebook)
2. Guest opens invitation page
3. Guest submits RSVP (attending/declining + guest count)
4. RSVP stored in database
5. Couple views RSVP stats in dashboard
6. Real-time updates on dashboard overview
```

---

## Static Prototype Reference

The `_static_backup/` directory contains the complete static HTML/CSS/JS prototype. This serves as the **design reference** for the Next.js implementation:

| File | Size | Lines | Purpose |
|------|------|-------|---------|
| `index.html` | 98 KB | 2,612 | Landing page with all sections |
| `templates.html` | 104 KB | 2,749 | Template gallery with filters |
| `order.html` | 95 KB | 2,363 | 5-step order wizard |
| `dashboard.html` | 68 KB | 1,658 | Customer dashboard |
| `admin/index.html` | 91 KB | 1,789 | Admin dashboard |
| `invite/prabod-sanduni.html` | 104 KB | — | Live invitation demo |

> **Note:** These files are self-contained with inline styles and scripts. They serve as the visual specification for converting to React components.

---

*Last updated: June 2026*
]]>

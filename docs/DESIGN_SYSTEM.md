<![CDATA[# 🎨 WedLanka — Design System Guide

This document describes the WedLanka visual design system. All UI development should follow these guidelines to maintain consistency and the premium aesthetic of the platform.

---

## Table of Contents

- [Philosophy](#philosophy)
- [Color Palette](#color-palette)
- [Typography](#typography)
- [Spacing & Layout](#spacing--layout)
- [Components](#components)
- [Animations](#animations)
- [Responsive Breakpoints](#responsive-breakpoints)
- [Accessibility](#accessibility)

---

## Philosophy

WedLanka's design embodies **elegance, luxury, and cultural richness**. Every visual element should evoke the feeling of a premium wedding experience while remaining accessible and easy to use.

### Core Principles
1. **Premium & Luxurious** — Dark backgrounds with gold accents, glassmorphism, and subtle grain textures
2. **Culturally Respectful** — Support for Sinhala script, traditional wedding motifs, and Sri Lankan aesthetics
3. **Motion with Purpose** — Animations enhance the experience without being distracting
4. **Mobile First** — Every layout is designed to look stunning on mobile devices

---

## Color Palette

### Primary — Gold
The gold palette represents elegance and celebration.

| Token | Hex | Usage |
|-------|-----|-------|
| `--gold` | `#C9A84C` | Primary accent, icons, highlights |
| `--gold-light` | `#E8C97A` | Hover states, lighter accents |
| `--gold-dark` | `#8B6914` | Shadows, gradient anchors |

### Secondary — Crimson
Crimson represents tradition and the warmth of Sri Lankan weddings.

| Token | Hex | Usage |
|-------|-----|-------|
| `--crimson` | `#7C1B2E` | Secondary accent, special CTAs |
| `--crimson-dark` | `#4A0011` | Deep gradient anchors |
| `--crimson-mid` | `#A0253D` | Lighter crimson variant |

### Backgrounds — Dark Theme
The dark theme provides a luxurious canvas for gold and crimson elements.

| Token | Hex | Usage |
|-------|-----|-------|
| `--dark` | `#0F0A05` | Page background |
| `--dark-surface` | `#1C1208` | Elevated surfaces |
| `--dark-card` | `#160E06` | Card backgrounds |

### Light Theme — Ivory
Reserved for invitation pages and light-mode variants.

| Token | Hex | Usage |
|-------|-----|-------|
| `--ivory` | `#FAF6EF` | Light page background |
| `--ivory-dark` | `#F0EAE0` | Light card background |

### Text Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--white` | `#FFFFFF` | Primary text on dark backgrounds |
| `--text-dark` | `#2C1810` | Primary text on light backgrounds |
| `--text-medium` | `#6B4C30` | Secondary text |
| `--text-light` | `#A88B70` | Muted text, captions |

### Glass (Glassmorphism)

| Token | Value | Usage |
|-------|-------|-------|
| `--glass` | `rgba(255,255,255,0.06)` | Glass card background |
| `--glass-border` | `rgba(201,168,76,0.2)` | Glass card border |
| `--glass-hover` | `rgba(255,255,255,0.10)` | Glass card hover state |

### Semantic / Status Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--green` | `#2ECC71` | Success, confirmed, attending |
| `--red` | `#E74C3C` | Error, declined, alerts |
| `--yellow` | `#F39C12` | Warning, pending |
| `--blue` | `#3498DB` | Info, links |

### Gradients

| Token | Definition | Usage |
|-------|-----------|-------|
| `--gradient-hero` | `135deg: #0F0A05 → #1C0A12 → #0A0A1A` | Hero section background |
| `--gradient-gold` | `135deg: #8B6914 → #C9A84C → #E8C97A → #C9A84C` | Gold buttons, highlights |
| `--gradient-crimson` | `135deg: #4A0011 → #7C1B2E → #A0253D` | Crimson buttons |

---

## Typography

### Font Families

| Font | CSS Variable | Weight | Usage |
|------|-------------|--------|-------|
| **Inter** | `--font-body` | 300, 400, 500, 600, 700 | Body text, UI labels, form inputs |
| **Cormorant Garamond** | `--font-display` | 400, 600, 700 (+ italic) | Section titles, headings, couple names |
| **Great Vibes** | `--font-script` | 400 | Decorative script text, "forever" accents |
| **Noto Sans Sinhala** | `--font-sinhala` | 400, 600 | All Sinhala text content |

### Font Usage Example
```css
/* Body text */
font-family: var(--font-body), sans-serif;

/* Display heading */
font-family: var(--font-display), serif;

/* Decorative script */
font-family: var(--font-script), cursive;

/* Sinhala text */
font-family: var(--font-sinhala), sans-serif;
```

### Heading Scale

| Element | Size | Weight | Font |
|---------|------|--------|------|
| Section Label | `0.75rem` | 600, uppercase | Body (Inter) |
| Section Title | `clamp(2rem, 5vw, 3.5rem)` | 700 | Display (Cormorant) |
| Section Subtitle | `1rem` | 400 | Body (Inter) |

---

## Spacing & Layout

### Border Radii

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | `8px` | Small elements, badges |
| `--radius-md` | `16px` | Cards, modals |
| `--radius-lg` | `24px` | Large cards, sections |
| `--radius-xl` | `32px` | Hero elements |
| `50px` | — | Buttons (pill shape) |

### Layout Dimensions

| Token | Value | Usage |
|-------|-------|-------|
| `--sidebar-w` | `260px` | Dashboard sidebar width |
| `--topbar-h` | `64px` | Dashboard topbar height |
| Container | `90% / max 1200px` | Main content container |

### Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-gold` | `0 8px 40px rgba(201,168,76,0.25)` | Gold buttons, highlighted cards |
| `--shadow-crimson` | `0 8px 40px rgba(124,27,46,0.35)` | Crimson elements |
| `--shadow-dark` | `0 20px 60px rgba(0,0,0,0.6)` | Elevated surfaces |

---

## Components

### Buttons

```html
<!-- Primary CTA -->
<button class="btn btn-gold">Browse Templates</button>

<!-- Secondary CTA -->
<button class="btn btn-outline">Learn More</button>

<!-- Crimson accent -->
<button class="btn btn-crimson">Order Now</button>

<!-- WhatsApp sharing -->
<button class="btn btn-whatsapp">Share via WhatsApp</button>
```

**Behavior:** All buttons include a hover pseudo-element overlay and `translateY(-2px)` lift effect.

### Glass Cards

```html
<div class="glass-card">
  <h3>Card Title</h3>
  <p>Card content with glassmorphism effect</p>
</div>
```

**Properties:**
- Background: `rgba(255,255,255,0.06)`
- Border: `1px solid rgba(201,168,76,0.2)`
- Backdrop filter: `blur(16px)`
- Hover: `translateY(-4px)` with enhanced shadow

### Badges

```html
<span class="badge badge-green">Active</span>
<span class="badge badge-red">Declined</span>
<span class="badge badge-yellow">Pending</span>
<span class="badge badge-blue">Info</span>
<span class="badge badge-gold">Premium</span>
```

### Section Headers

```html
<div class="section-header">
  <span class="section-label">Our Templates</span>
  <h2 class="section-title">Stunning <span>Wedding</span> Designs</h2>
  <p class="section-subtitle">Browse our curated collection of beautiful templates</p>
</div>
```

### Grain Overlay

```html
<div class="grain-overlay"></div>
```

Add inside any section that needs the premium noise texture effect. Uses an SVG `feTurbulence` filter at 4% opacity.

---

## Animations

### Scroll Reveal Classes

Apply these classes to elements that should animate when they enter the viewport:

| Class | Effect |
|-------|--------|
| `.reveal` | Fade in + slide up (40px) |
| `.reveal-left` | Fade in + slide from left (60px) |
| `.reveal-right` | Fade in + slide from right (60px) |
| `.reveal-scale` | Fade in + scale up (0.9 → 1.0) |

### Stagger Delays

Use with reveal classes for sequential animations:

```html
<div class="reveal delay-1">First</div>
<div class="reveal delay-2">Second</div>
<div class="reveal delay-3">Third</div>
```

Delays range from `0.1s` (`.delay-1`) to `0.6s` (`.delay-6`).

### Keyframe Animations

| Animation | Duration | Use Case |
|-----------|----------|----------|
| `fadeInUp` | Custom | Element entrance from below |
| `fadeInDown` | Custom | Element entrance from above |
| `fadeIn` | Custom | Simple opacity fade |
| `pulse` | Repeating | Attention-drawing pulse |
| `bounce` | Repeating | Scroll indicator bounce |
| `floatRings` | Repeating | Decorative floating effect |
| `shimmer` | Repeating | Background position shimmer |

### Transition Easing

```css
var(--transition): 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

Use this variable for all interactive transitions to maintain consistent motion feel.

---

## Responsive Breakpoints

Follow a **mobile-first** approach. Key breakpoints:

| Breakpoint | Width | Target |
|------------|-------|--------|
| Default | < 640px | Mobile phones |
| `sm` | ≥ 640px | Large phones |
| `md` | ≥ 768px | Tablets |
| `lg` | ≥ 1024px | Laptops |
| `xl` | ≥ 1280px | Desktops |

### Dashboard Layout
- **Mobile:** Sidebar hidden (overlay on toggle), single-column content
- **Desktop:** Fixed sidebar (260px) + fluid main content area

---

## Accessibility

### Guidelines
- Maintain WCAG 2.1 AA contrast ratios (especially gold text on dark backgrounds)
- All interactive elements must be keyboard accessible
- ARIA labels for icon-only buttons
- Focus indicators on form elements and buttons
- `prefers-reduced-motion` — respect user motion preferences by disabling scroll animations
- Alt text on all images
- Semantic HTML elements (`<nav>`, `<main>`, `<section>`, `<article>`)

### Color Contrast Notes
- `--gold` (#C9A84C) on `--dark` (#0F0A05) → **8.2:1** ✅ AAA
- `--white` (#FFFFFF) on `--dark` (#0F0A05) → **19.4:1** ✅ AAA
- `--gold-light` (#E8C97A) on `--dark` (#0F0A05) → **10.8:1** ✅ AAA

---

*Last updated: June 2026*
]]>

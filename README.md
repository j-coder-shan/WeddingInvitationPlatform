<![CDATA[<div align="center">

# 💍 WedLanka

### Sri Lanka's Premium Digital Wedding Invitation Platform

[![Next.js](https://img.shields.io/badge/Next.js-16.2.7-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-gold?style=for-the-badge)](LICENSE)

*Create stunning bilingual (Sinhala & English) digital wedding invitations.  
Share with loved ones via WhatsApp & Facebook.*

[🌐 Live Demo](https://wedlanka.lk) · [📋 Features](#-features) · [🚀 Getting Started](#-getting-started) · [📖 Documentation](docs/)

---

</div>

## 📖 About

**WedLanka** is a premium digital wedding invitation platform designed specifically for **Sri Lankan couples**. It allows couples to create beautiful, animated wedding invitations in both **Sinhala** and **English**, complete with RSVP tracking, countdown timers, Google Maps integration, and seamless sharing through WhatsApp and Facebook.

The platform features a luxurious dark-themed design with gold accents, glassmorphism UI elements, and smooth animations — delivering an elegant digital experience that matches the beauty of a traditional wedding.

---

## ✨ Features

### 🎨 For Couples
| Feature | Description |
|---------|-------------|
| **50+ Template Designs** | Curated templates including Poruwa Ceremony, Modern Elegance, Garden Wedding, Golden Classic, Royal Heritage, and more |
| **Bilingual Support** | Full Sinhala (සිංහල) & English invitation text |
| **Animated Envelope** | Beautiful envelope opening animation on invitation load |
| **Live RSVP Tracking** | Real-time guest response tracking with attendance status |
| **Countdown Timer** | Animated countdown to the wedding day |
| **Google Maps** | Embedded maps for ceremony & reception venues |
| **Guest Wishes Board** | Guests can leave heartfelt messages for the couple |
| **WhatsApp Sharing** | One-tap sharing via WhatsApp with personalized links |
| **Add to Calendar** | Guests can save the date directly to their calendars |
| **Photo Gallery** | Showcase engagement & pre-wedding photos |
| **Background Music** | Optional ambient music on invitation pages |
| **Mobile Responsive** | Optimized for all devices and screen sizes |

### 📊 Customer Dashboard
- **Overview** — At-a-glance stats (RSVPs, views, attendance)
- **RSVP Tracker** — Paginated table of all guest responses
- **Guest Wishes** — View and manage guest messages
- **Share Invitation** — Multiple sharing options (WhatsApp, link copy, social media)
- **Invitation Management** — View status, expiry, and invitation link
- **Wedding Countdown** — Days remaining until the big day

### 🔧 Admin Dashboard
- **KPI Dashboard** — Revenue, orders, active templates, and customer metrics
- **Order Management** — Track and manage all incoming orders with status badges
- **Template Management** — Add, edit, and organize invitation templates
- **Customer Management** — View and manage registered couples
- **Message Center** — Handle customer inquiries and support messages
- **Revenue Analytics** — Visual revenue charts and trend indicators

---

## 💰 Pricing Plans

| Plan | Price (LKR) | Key Features |
|------|-------------|-------------|
| **Basic** | 2,500 | 1 template, English only, 50 RSVPs, 3 months |
| **Standard** ⭐ | 5,000 | 3 templates, Bilingual, 200 RSVPs, Countdown, Wishes, WhatsApp, 6 months |
| **Premium** | 9,999 | All Standard + Photo gallery (20), 500 RSVPs, Envelope animation, Music, Custom domain, 12 months |
| **Luxury** | 19,999 | All Premium + Unlimited photos & RSVPs, Video intro, Custom animations, VIP consultation, 24 months |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 16.2.7](https://nextjs.org/) (App Router) |
| **UI Library** | [React 19.2.4](https://reactjs.org/) |
| **Language** | [TypeScript 5.x](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS 4.x](https://tailwindcss.com/) + Custom CSS Design System |
| **Fonts** | Google Fonts — Inter, Cormorant Garamond, Great Vibes, Noto Sans Sinhala |
| **Linting** | ESLint 9 with Next.js config |
| **Package Manager** | npm |

---

## 🎨 Design System

WedLanka uses a custom design system built on CSS custom properties:

### Color Palette
```
Gold (Primary)    → #C9A84C / #E8C97A / #8B6914
Crimson           → #7C1B2E / #4A0011 / #A0253D
Dark Background   → #0F0A05 / #1C1208
Ivory (Light)     → #FAF6EF / #F0EAE0
```

### Typography
| Font | Usage |
|------|-------|
| **Inter** (300–700) | Body text, UI elements |
| **Cormorant Garamond** (400, 600, 700) | Display headings |
| **Great Vibes** (400) | Script/cursive decorative text |
| **Noto Sans Sinhala** (400, 600) | Sinhala language text |

### UI Components
- **Glass Cards** — Glassmorphism with backdrop-filter blur
- **Gold/Crimson/WhatsApp Buttons** — Gradient buttons with hover animations
- **Status Badges** — Color-coded badges (green, red, yellow, blue, gold)
- **Scroll Animations** — Reveal, slide, and scale animations with stagger delays
- **Grain Overlay** — SVG noise texture for premium feel

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/j-coder-shan/WeddingInvitationPlatform.git
   cd WeddingInvitationPlatform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint for code quality checks |

---

## 📁 Project Structure

```
WeddingInvitationPlatform/
│
├── src/
│   └── app/
│       ├── layout.tsx          # Root layout (fonts, metadata, SEO)
│       ├── page.tsx            # Home page
│       ├── globals.css         # WedLanka design system & utilities
│       └── favicon.ico         # Site favicon
│
├── _static_backup/             # Static HTML prototype (reference)
│   ├── index.html              # Landing page prototype
│   ├── templates.html          # Template gallery prototype
│   ├── order.html              # Multi-step order form prototype
│   ├── dashboard.html          # Customer dashboard prototype
│   ├── admin/
│   │   └── index.html          # Admin dashboard prototype
│   └── invite/
│       └── prabod-sanduni.html # Live invitation demo
│
├── public/                     # Static assets
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── package.json                # Dependencies & scripts
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
├── postcss.config.mjs          # PostCSS configuration
├── eslint.config.mjs           # ESLint configuration
└── README.md                   # This file
```

---

## 📄 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| **Home / Landing** | `/` | Hero section, featured templates, how it works, pricing, testimonials, FAQ, contact |
| **Templates Gallery** | `/templates` | Browse & filter all available invitation templates |
| **Order Form** | `/order` | 5-step wizard: Choose Template → Wedding Details → Venue → Customize → Review & Submit |
| **Customer Dashboard** | `/dashboard` | RSVP tracking, invitation management, guest wishes, sharing tools |
| **Admin Dashboard** | `/admin` | Revenue analytics, order & template management, customer management |
| **Live Invitation** | `/invite/[slug]` | Individual wedding invitation page (public guest-facing) |

---

## 🔑 Key Technical Features

- **Canvas Particle Animation** — Bokeh-style particle background on the hero section
- **Intersection Observer** — Scroll-triggered reveal animations
- **Multi-step Form Wizard** — Step navigation with per-step validation
- **Drag & Drop Upload** — Photo uploads with preview for bride, groom, couple, and gallery images
- **SVG Donut Charts** — RSVP breakdown visualization (no charting library)
- **CSS Revenue Charts** — Admin revenue visualization using pure CSS
- **Confetti Animation** — Celebration effect on order submission
- **Language Toggle** — Real-time EN ↔ Sinhala text switching
- **Toast Notifications** — Non-intrusive notification system
- **Responsive Sidebar** — Collapsible dashboard navigation with mobile overlay

---

## 🌐 SEO & Metadata

The platform includes comprehensive SEO configuration:

- **Title:** `WedLanka – Digital Wedding Invitations | Sri Lanka`
- **Description:** Optimized meta description for search engines
- **Keywords:** wedding invitation, Sri Lanka, digital invitation, Sinhala wedding, WedLanka
- **Open Graph:** Full OG tags for social media sharing
- **Semantic HTML:** Proper heading hierarchy and ARIA labels

---

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 📞 Contact

| Channel | Details |
|---------|---------|
| **Email** | hashanprabboth@gmail.com |
| **WhatsApp** | +94 77 123 4567 |
| **Website** | [wedlanka.lk](https://wedlanka.lk) |
| **GitHub** | [@j-coder-shan](https://github.com/j-coder-shan) |

---

<div align="center">

**Made with ❤️ in Sri Lanka 🇱🇰**

*Celebrating love, one invitation at a time.*

</div>
]]>

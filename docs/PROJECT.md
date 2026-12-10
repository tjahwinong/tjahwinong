# Tjahwinong — Personal Project Hub

> Ruang kecil untuk semua project: edukasi IT, office & skill, hiburan, dan roadmap belajar.

## Overview

Landing page minimalis untuk menampilkan portfolio project pribadi. Dibangun dengan React 19, TypeScript, Tailwind CSS v4, dan Vite.

**Live URL:** (akan diisi setelah deploy)
**Repository:** (akan diisi setelah push ke GitHub)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19.2.6 |
| Language | TypeScript 5.9.3 |
| Styling | Tailwind CSS 4.1.17 (@tailwindcss/vite) |
| Build Tool | Vite 7.3.7 + vite-plugin-singlefile |
| Utilities | clsx 2.1.1, tailwind-merge 3.4.0 |
| Icons | Custom SVG component system |
| Font | Inter (Google Fonts, variable font) |

---

## Project Structure

```
src/
├── App.tsx                 # Root component, state management, routing logic
├── main.tsx                # Entry point
├── index.css               # Global styles, CSS variables, animations
├── vite-env.d.ts           # Vite type declarations
├── utils/
│   └── cn.ts               # clsx + tailwind-merge helper
├── data/
│   └── projects.ts         # Project data, types, categories, status styles
├── components/
│   ├── common.tsx          # Brand, StatusBadge, Avatar
│   ├── Icon.tsx            # SVG icon system (30+ icons)
│   ├── Topbar.tsx          # Sticky header with search, menu, profile
│   ├── Sidebar.tsx         # Left navigation drawer (desktop + mobile)
│   ├── Toolbar.tsx         # Search, status filter, category chips
│   ├── Hero.tsx            # Featured project showcase
│   ├── ProjectCard.tsx     # Project grid card
│   ├── ProjectModal.tsx    # Project detail modal
│   └── ThemeToggle.tsx     # Light/dark mode toggle
├── assets/
│   ├── avatar.jpg
│   └── avatardefault.jpg
└── index.html              # HTML template, meta tags
```

---

## Data Model

### Project
```typescript
interface Project {
  id: string;              // Unique identifier (slug)
  name: string;            // Display name
  description: string;     // Short description (card)
  longDescription: string; // Full description (modal)
  category: CategoryId;    // coding | productivity | fun | roadmap
  status: Status;          // Live | Beta | Completed | Planned
  icon: IconName;          // Icon identifier
  accent: Accent;          // Color theme: sage | peach | butter | sky | lilac | rose
  tags: string[];          // Technology/category tags
  highlights: string[];    // Feature bullet points
  year: string;            // Release/planned year
  url?: string;            // Live project URL (optional)
  featured?: boolean;      // Selected for Hero section
}
```

### Category
```typescript
interface Category {
  id: CategoryId;
  label: string;        // Display label
  navLabel: string;     // Short label for nav
  description: string;  // Category description
  accent: Accent;       // Category color theme
  icon: IconName;       // Category icon
}
```

### Status Types
- **Live** — Published, accessible
- **Beta** — Functional, testing phase (current default for active projects)
- **Progress** — Sedang dikerjakan, sebagian fitur sudah bisa diakses
- **Completed** — Finished, no active development
- **Planned** — In roadmap, not started

### Accent Colors
| Name | Hex | Use Case |
|------|-----|----------|
| sage | #54755a | Coding/Education |
| peach | #a36844 | Office & Skill |
| butter | #8e7429 | Roadmap |
| sky | #456f91 | Database/SQL |
| lilac | #6a5b96 | Fun/Entertainment |
| rose | #a05d66 | Courses/Live projects |

---

## Current Project Inventory (11 projects)

| ID | Name | Category | Status | Year | URL |
|----|------|----------|--------|------|-----|
| livejs | LiveJS | coding | Beta | 2025 | https://livejs.kaderjenengan.xyz |
| html-css-guide | html-css-guide | coding | Progress | 2024 | https://htmlcss.kaderjenengan.xyz |
| html-css-crash-course | html-css-crash-course | coding | Beta | 2025 | https://htmlcss.kaderjenengan.xyz |
| linux-command | linux-command | coding | Beta | 2024 | https://linux-command.kaderjenengan.xyz |
| sql | Sql | coding | Planned | 2025 | — |
| latihan-ngetik | Latihan Ngetik | productivity | Beta | 2025 | https://ngetik.kaderjenengan.xyz |
| bojo | Bojo | fun | Beta | 2025 | https://bojo.kaderjenengan.xyz |
| orkestra | Orkestra | fun | Beta | 2026 | https://orkestra.kaderjenengan.xyz |
| lupa | Lupa | fun | Beta | 2026 | https://lupa.kaderjenengan.xyz |
| tantangan-excel | Tantangan Excel | productivity | Beta | 2026 | https://tantangan-excel.kaderjenengan.xyz |
| tantangan-word | Tantangan Word | roadmap | Planned | 2026 | — |

**Status distribution:** 8 Beta · 1 Progress · 2 Planned
**Featured project:** Tantangan Excel (`featured: true`)

---

## Features

### Implemented
- [x] Responsive layout (desktop sidebar + mobile drawer)
- [x] Category navigation with project counts
- [x] Real-time search (name, description, tags, category)
- [x] Status filter (Beta/Progress/Planned)
- [x] Save/unsave projects (localStorage persistence)
- [x] Project detail modal with highlights & tags
- [x] Dual card actions (Detail + Kunjungi Project)
- [x] Tag click → filtered search via URL (`?search=`)
- [x] Light/dark mode toggle with localStorage persistence
- [x] Featured project hero section
- [x] Staggered entrance animations
- [x] Keyboard shortcuts (`/` = focus search, `Esc` = close modal/drawer)
- [x] Reduced motion support (`prefers-reduced-motion`)
- [x] Toast notifications for save/unsave actions
- [x] Single-file build output (vite-plugin-singlefile)

### Accessibility
- Semantic HTML5 structure
- ARIA labels on all interactive elements
- Focus-visible outlines
- Keyboard navigation throughout
- Live regions for dynamic content
- Color contrast compliance (WCAG AA)

---

## Commands

```bash
# Development
npm run dev

# Production build (single HTML file)
npm run build

# Preview production build
npm run preview
```

---

## Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies, scripts |
| `tsconfig.json` | TypeScript config |
| `vite.config.ts` | Vite + singlefile plugin config |
| `index.html` | HTML template, meta tags |

---

## Branding

- **Name:** Tjahwinong
- **Tagline:** Ruang kecil untuk semua project
- **Author:** L. Haryanto
- **Email:** ngobrol@kaderjenengan.xyz
- **Color Scheme:** Paper (#f7f6f1), Ink (#20261f), Sage accent
- **Logo:** Sparkles icon in dark green container

---

## Deployment

Build output: `dist/index.html` (single self-contained file, ~430 KB, ~175 KB gzipped)

Deployable to any static hosting:
- Netlify / Vercel / Cloudflare Pages
- GitHub Pages
- Surge.sh
- Any CDN with HTML support

No server-side requirements.
# Tjahwinong — Personal Project Hub

> Ruang kecil untuk semua project: edukasi IT, office & skill, hiburan, dan roadmap belajar.

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL%203.0-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Build](https://img.shields.io/badge/Build-Single_File-4B5563)](https://github.com/tjahwinong/tjahwinong)

---

## Overview

Minimalist landing page showcasing personal projects across four categories:

| Category | Projects | Focus |
|----------|----------|-------|
| **Edukasi IT** | 5 | JavaScript playground, HTML/CSS guides, Linux commands, SQL practice |
| **Office & Skill** | 2 | Typing practice, Excel challenges |
| **Fun & Hiburan** | 3 | Browser games, interactive color fractal |
| **Roadmap** | 1 | Planned Word challenge |

**Total:** 11 projects (8 Beta, 1 Progress, 2 Planned)

---

## Features

- **Responsive layout** — Desktop sidebar + mobile drawer navigation
- **Real-time search** — Filter by name, description, tags, category
- **Status filter** — Beta / Progress / Planned
- **Save projects** — Persisted to localStorage
- **Project detail modal** — Highlights, tags, status, "Kunjungi Project"
- **Dual card actions** — Detail + Kunjungi Project
- **Dark mode** — System preference detection, manual toggle, persisted
- **Keyboard shortcuts** — `/` search, `Esc` close
- **Accessibility** — Semantic HTML, ARIA labels, focus management, reduced motion
- **Single-file build** — Self-contained HTML (~435 KB, 175 KB gzipped)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 |
| Language | TypeScript 5.9 |
| Styling | Tailwind CSS 4 (CSS-first config) |
| Build | Vite 7 + vite-plugin-singlefile |
| Icons | Custom SVG component system |
| Font | Inter (variable, self-hosted via Google Fonts) |

---

## Quick Start

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build (single HTML file)
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── App.tsx                 # Root component, state management
├── main.tsx                # Entry point
├── index.css               # Global styles, CSS variables, animations
├── data/
│   └── projects.ts         # Project data, types, categories, styles
├── components/
│   ├── common.tsx          # Brand, StatusBadge, Avatar
│   ├── Icon.tsx            # 30+ SVG icons
│   ├── Topbar.tsx          # Sticky header
│   ├── Sidebar.tsx         # Navigation drawer
│   ├── Toolbar.tsx         # Search, filter, category chips
│   ├── Hero.tsx            # Featured project showcase
│   ├── ProjectCard.tsx     # Project grid card
│   ├── ProjectModal.tsx    # Project detail modal
│   └── ThemeToggle.tsx     # Dark/light mode toggle
└── utils/
    └── cn.ts               # clsx + tailwind-merge helper
```

---

## Documentation

| Document | Description |
|----------|-------------|
| [`docs/PROJECT.md`](PROJECT.md) | Project overview, tech stack, data model, features |
| [`CHANGES.md`](CHANGES.md) | Complete changelog |
| [`ROADMAP.md`](ROADMAP.md) | Development plan with milestones |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Technical architecture deep-dive |

---

## Deployment

Build output: `dist/index.html` — single self-contained file.

Deployable to any static hosting:
- Netlify / Vercel / Cloudflare Pages
- GitHub Pages
- Any CDN with HTML support

No server-side requirements.

---

## License

Licensed under [GPL-3.0](LICENSE) — see LICENSE file for details.

Copyright © 2026 L. Haryanto

---

## Author

**L. Haryanto** — Front-end learner & builder of small useful things.

[GitHub](https://github.com/tjahwinong) · [Portfolio](https://)
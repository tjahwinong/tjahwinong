# Technical Architecture

## Overview

Single-page React application with client-side state management, CSS-in-JS via Tailwind CSS v4, and single-file build output.

---

## Component Hierarchy

```
App (root)
├── Sidebar (fixed, lg:static)
│   ├── Brand
│   ├── Avatar
│   ├── NavItem[] (categories + saved)
│   ├── Collaboration CTA (mailto)
│   └── Social links + copyright
├── Topbar (sticky)
│   ├── Mobile menu button
│   ├── Brand (compact)
│   ├── Active filter breadcrumb
│   ├── Search trigger
│   ├── Collaboration badge
│   ├── GitHub link
│   └── Avatar
├── Hero (featured project)
│   ├── Author byline
│   ├── Headline + description
│   ├── CTA buttons (Explore + Contact)
│   ├── Stats (projects, categories, ready, saved)
│   └── Featured project card (rotated)
├── Toolbar
│   ├── Title + project count
│   ├── Search input (with clear, / shortcut hint)
│   ├── Status select
│   └── Category filter chips (horizontal scroll)
├── Project Sections (grouped by category)
│   ├── Section header (icon, label, count, description)
│   └── ProjectCard[] (grid: 1/2/3 cols)
│       ├── Icon + status badge
│       ├── Star (save/unsave)
│       ├── Name + description
│       ├── Tags (max 3)
│       └── Footer (category, year, action button)
├── ProjectModal (portal, overlay)
│   ├── Header (icon, category, year, close)
│   ├── Status badges
│   ├── Title + long description
│   ├── Highlights (checklist)
│   ├── Tags
│   ├── Planned notice (if applicable)
│   └── Footer (status label, save button, close)
├── Toast (portal, fixed bottom-center)
└── Mobile Drawer (portal, overlay + sidebar)
```

---

## State Management

### App.tsx — Single Source of Truth

```typescript
// Filters
activeFilter: CategoryFilter      // "all" | "coding" | "productivity" | "fun" | "roadmap" | "saved"
query: string                     // Search input
status: StatusFilter              // "all" | "Live" | "Beta" | "Completed" | "Planned"

// Data
saved: string[]                   // Project IDs (persisted to localStorage)
selected: Project | null          // Open modal project

// UI
drawerOpen: boolean               // Mobile sidebar
toast: ToastState | null          // Notification
```

### Derived State (useMemo)

```typescript
counts: FilterCounts              // Per-category + saved counts
filteredProjects: Project[]       // Filtered by all criteria
groups: { category, items }[]     // Grouped by category, filtered empty
hasFilters: boolean               // Any active filter?
activeLabel: string               // Human-readable filter label
activeCategory: Category | null   // For description display
emptySaved: boolean               // Special empty state
```

### Persistence

- **Saved projects:** `localStorage` key `tjahwinong.saved.v1`
- **Theme (future):** `localStorage` key `tjahwinong.theme`

---

## Data Flow

```
User Interaction
       │
       ▼
Event Handler (App.tsx)
       │
       ├──▶ setActiveFilter / setQuery / setStatus / setSaved / setSelected
       │
       ▼
useMemo Recalculation
       │
       ├──▶ filteredProjects
       ├──▶ groups
       ├──▶ counts
       └──▶ hasFilters / activeLabel
       │
       ▼
Component Re-render (React reconciliation)
       │
       ├──▶ Toolbar (search, status, chips)
       ├──▶ Project Sections (filtered cards)
       ├──▶ Sidebar (counts, active state)
       └▶ Hero (savedCount)
```

---

## Styling Architecture

### Tailwind CSS v4 (@tailwindcss/vite)

- **CSS-first configuration** via `@theme` in `index.css`
- **No tailwind.config.js** — all config in CSS
- **CSS variables** for design tokens (colors, shadows)
- **Utilities** for animations, scrollbar hiding, dot grid

### Design Tokens (CSS Variables)

```css
/* Colors */
--color-paper: #f7f6f1;       /* Page background */
--color-card: #ffffff;        /* Card backgrounds */
--color-ink: #20261f;         /* Primary text */
--color-ink-soft: #3d453d;    /* Secondary text */
--color-muted: #6f766c;       /* Muted text */
--color-line: #e7e5dc;        /* Borders, dividers */

/* Accents (6 colors × 5 variants each) */
--color-sage, --color-sage-deep
--color-peach, --color-peach-deep
--color-butter, --color-butter-deep
--color-sky, --color-sky-deep
--color-lilac, --color-lilac-deep
--color-rose, --color-rose-deep

/* Shadows */
--shadow-soft: 0 1px 2px rgba(32,38,31,0.04), 0 8px 24px -20px rgba(32,38,31,0.25);
--shadow-lift: 0 2px 4px rgba(32,38,31,0.04), 0 18px 38px -24px rgba(32,38,31,0.35);
--shadow-float: 0 24px 60px -28px rgba(32,38,31,0.4);
```

### Component Styling Pattern

```tsx
// cn() helper = clsx + tailwind-merge
import { cn } from "../utils/cn";

<div className={cn(
  "base-classes",
  condition && "conditional-classes",
  variant === "a" ? "variant-a" : "variant-b"
)} />
```

### Accent System

```typescript
// src/data/projects.ts
export const accentStyles: Record<Accent, {
  tile: string;      // Background + border for icon containers
  text: string;      // Text color for icon containers
  soft: string;      // Subtle background (modals, headers)
  dot: string;       // Category indicator dot
  ring: string;      // Focus ring color
}> = { ... };
```

Usage:
```tsx
const accent = accentStyles[project.accent];
<span className={cn("grid h-9 w-9 place-items-center rounded-xl border", accent.tile, accent.text)}>
  <Icon name={project.icon} />
</span>
```

---

## Animation System

### Keyframes (index.css)

| Animation | Duration | Easing | Use Case |
|-----------|----------|--------|----------|
| `fade-up` | 650ms | cubic-bezier(0.22, 0.68, 0.3, 1) | Card entrance |
| `fade-in` | 350ms | ease-out | Overlay backgrounds |
| `sheet-in` | 400ms | cubic-bezier(0.22, 0.68, 0.3, 1) | Modal entry |
| `soft-pulse` | 2.4s | ease-in-out infinite | Live indicator dots |
| `toast-in` | 300ms | cubic-bezier(0.22, 0.68, 0.3, 1) | Toast entry |
| `drawer-in` | 320ms | cubic-bezier(0.22, 0.68, 0.3, 1) | Mobile drawer |
| `star-pop` | 350ms | ease-out | Star button save |

### Staggered Entrance

```tsx
// ProjectCard.tsx
style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
className="animate-fade-up"
```

Max 8 items staggered (400ms total spread), then simultaneous.

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
  html { scroll-behavior: auto; }
}
```

---

## Icon System

### Implementation: `src/components/Icon.tsx`

- **30+ icons** as inline SVG paths
- **Single component** with `name` prop (type-safe via `IconName` union)
- **Customizable:** `className`, `strokeWidth`
- **No external deps** — zero bundle cost for unused icons
- **Accessibility:** `aria-hidden="true"`, `focusable="false"`

### Adding New Icons

1. Add to `IconName` union type
2. Add SVG path to `paths` record
3. Use: `<Icon name="new-icon" className="h-5 w-5" />`

---

## Build Configuration

### Vite Config (`vite.config.ts`)

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import singlefile from "vite-plugin-singlefile";

export default defineConfig({
  plugins: [react(), singlefile()],
  build: {
    cssCodeSplit: false,  // Single CSS in HTML
  },
});
```

### Output

- **Single HTML file** with inlined CSS + JS
- **No separate assets** (images as data URIs or external)
- **Size:** ~430 KB (175 KB gzipped)
- **No server required** — works via `file://` protocol

---

## TypeScript Configuration

### `tsconfig.json` Highlights

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "allowImportingTsExtensions": true
  }
}
```

- **Strict mode** enabled
- **Path aliases** not used (flat imports)
- **Type checking** via `tsc --noEmit` (not in build)

---

## Accessibility Checklist

| Feature | Implementation |
|---------|----------------|
| Semantic HTML | `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<aside>`, `<footer>` |
| ARIA labels | All icon buttons, selects, inputs |
| Focus management | Modal trap, drawer trap, return focus on close |
| Keyboard nav | `/` search, `Esc` close, Tab order logical |
| Live regions | Toast (`role="status"`), search results count |
| Color contrast | WCAG AA verified for all text/bg combos |
| Reduced motion | `@media (prefers-reduced-motion)` disables animations |
| Alt text | Avatar images have descriptive alt |

---

## Performance Considerations

### Current Optimizations
- Single-file build (1 HTTP request)
- CSS variables (no runtime overhead)
- `useMemo` for derived state
- Staggered animations (GPU-accelerated transforms)
- `will-change` not needed (Tailwind handles)
- Lazy-loaded avatar images

### Potential Improvements
- Dynamic import for `ProjectModal` (code split)
- Virtualized list for 50+ projects (not needed at 12)
- Service worker for offline
- Image optimization (WebP/AVIF)

---

## Security

- **No user input processing** — XSS risk minimal
- **localStorage only** — no server communication
- **External links** use `rel="noreferrer noopener"`
- **No eval/Function constructor** — CSP compatible
- **Content Security Policy** ready (inline styles only from Tailwind)

---

## Testing Strategy (Not Yet Implemented)

| Layer | Tool | Coverage Target |
|-------|------|-----------------|
| Unit | Vitest + React Testing Library | Components, utils, data logic |
| Integration | Playwright | Filter flow, modal, save, drawer |
| Visual | Chromatic / Playwright snapshots | Component states |
| Accessibility | axe-core | CI integration |

---

## Future Architecture Changes

### If Project Count Grows (>50)
- Virtualized list (`@tanstack/react-virtual`)
- Pagination or infinite scroll
- Server-side search (Algolia/Meilisearch)

### If Multi-Page Needed
- Migrate to Astro/Next.js for SSR + SEO
- Keep component library, move data to CMS/MDX
- Add project detail pages (`/project/:id`)

### If Team Grows
- Storybook for component documentation
- Design token package (shared with other apps)
- E2E test suite in CI
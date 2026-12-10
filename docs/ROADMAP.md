# Development Roadmap

Planned improvements for Tjahwinong landing page.

---

## Phase 1: Data & Navigation (High Priority)

### 1.1 Add Project URLs
**Problem:** "Kunjungi Project" buttons don't navigate anywhere — missing `url` field.

**Solution:**
```typescript
// In src/data/projects.ts - extend Project interface
interface Project {
  // ... existing fields
  url?: string;        // Live demo URL
  repoUrl?: string;    // GitHub repository URL
  featured?: boolean;  // For Hero section selection
}
```

**Tasks:**
- [x] Add `url`, `featured` to Project type (`repoUrl` masih pending)
- [x] Update project URLs (9 dari 11 project sudah punya URL)
- [x] Update `ProjectCard.tsx` — wire "Kunjungi Project" to `project.url`
- [x] Update `ProjectModal.tsx` — tombol "Kunjungi Project" ke `project.url`
- [ ] Add `repoUrl` + tombol "Lihat Kode" (pending)
- [x] Handle missing URLs gracefully — tombol disembunyikan bila `url` kosong

**Status:** ✅ Sebagian besar DONE (2026-12-07) — tinggal `repoUrl`.

---

### 1.2 Fix Status Filter Options ✅ DONE (2026-12-07)
**Problem:** Toolbar shows "Live", "Completed" but no projects use these statuses.

**Solution:** Updated `Toolbar.tsx:30-35` to match actual statuses:
```typescript
const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "Semua status" },
  { value: "Beta", label: "Beta" },
  { value: "Progress", label: "Progress" },
  { value: "Planned", label: "Planned" },
  // Live & Completed removed until needed
];
```
**Note:** opsi `Progress` ditambahkan (2026-12-10) karena `html-css-guide` memakai status ini.

---

### 1.3 Dynamic Featured Project ✅ DONE (2026-06-12)
**Problem:** Hero always shows "Orkestra" (hardcoded in `App.tsx:52`).

**Solution:**
- Added `featured?: boolean` to Project type
- Select first `featured: true` project, fallback to first non-Planned
- Allow multiple featured (carousel?) — future enhancement

**Implementation:**
- `src/data/projects.ts:22` — added `featured` field
- `src/data/projects.ts:240` — marked Orkestra as `featured: true`
- `src/App.tsx:52-54` — priority-based selection logic

---

## Phase 2: SEO & Metadata (High Priority)

### 2.1 Open Graph / Twitter Cards
**Files:** `index.html` (static) + dynamic meta injection for project pages

**Required tags per project:**
```html
<meta property="og:title" content="{project.name} — Tjahwinong" />
<meta property="og:description" content="{project.description}" />
<meta property="og:image" content="{project.ogImage || '/og-default.png'}" />
<meta property="og:url" content="{project.url || siteUrl}" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{project.name}" />
<meta name="twitter:description" content="{project.description}" />
```

**Implementation options:**
- **Option A:** Static generation (Vite plugin) — generate HTML per project
- **Option B:** Client-side meta update (react-helmet-async) — simpler, works with SPA
- **Option C:** Server-side rendering (move to Next.js/Astro) — overkill for now

**Recommendation:** Option B (react-helmet-async) — minimal deps, works with current stack.

---

### 2.2 JSON-LD Structured Data
Add `Project` schema for rich search results:
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "LiveJS",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "Web",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "IDR" }
}
```

---

### 2.3 Sitemap & Robots
- Generate `sitemap.xml` at build time (all project URLs)
- Add `robots.txt` allowing all crawlers

---

## Phase 3: Dark Mode ✅ DONE (2026-06-12)

### 3.1 CSS Variables for Dark Theme
**File:** `src/index.css`

```css
@theme {
  /* Light (existing) */
  --color-paper: #f7f6f1;
  --color-card: #ffffff;
  --color-ink: #20261f;
  --color-ink-soft: #3d453d;
  --color-muted: #6f766c;
  --color-line: #e7e5dc;
  
  /* Accents (adjust for dark) */
  --color-sage: #e3efdf;
  --color-sage-deep: #52725a;
  /* ... */
}

/* Dark mode */
[data-theme="dark"] {
  --color-paper: #1a1f19;
  --color-card: #232a23;
  --color-ink: #f5f3ea;
  --color-ink-soft: #d9ded6;
  --color-muted: #a2a79e;
  --color-line: #3d453d;
  
  /* Accents - brighter for dark bg */
  --color-sage: #2d4a2f;
  --color-sage-deep: #8aae8c;
  --color-peach: #4a2d1a;
  --color-peach-deep: #dda77f;
  --color-butter: #4a3f1a;
  --color-butter-deep: #d9bb63;
  --color-sky: #1a3a5a;
  --color-sky-deep: #8bb4d2;
  --color-lilac: #3a2d5a;
  --color-lilac-deep: #a596cb;
  --color-rose: #4a2d30;
  --color-rose-deep: #d59aa1;
}
```

### 3.2 Theme Toggle Component
**New file:** `src/components/ThemeToggle.tsx`
- Icon button (sun/moon) with animated transitions
- Click toggles `data-theme` on `<html>`
- Persists to `localStorage`
- Respects `prefers-color-scheme` on first visit

### 3.3 Integration Points
- `src/App.tsx` — Theme state, persistence, `data-theme` application
- `src/components/Topbar.tsx` — Toggle button (desktop header)
- `src/components/Sidebar.tsx` — Toggle button (desktop sidebar + mobile drawer)

**Build:** 433 KB (176 KB gzipped)

### 3.4 Semantic Color Refactor ✅ DONE (2026-06-12)
**Problem:** Initial dark mode implementation used hardcoded colors, causing components to remain light-themed in dark mode.

**Solution:** Replaced all hardcoded color values with semantic Tailwind classes that map to CSS variables:
- `bg-card`, `bg-paper`, `bg-line` for backgrounds
- `text-ink`, `text-muted` for text
- `border-line` for borders
- `bg-sage`, `bg-butter`, `bg-peach`, `bg-sky`, `bg-lilac`, `bg-rose` for accents
- Updated `statusStyles` and `accentStyles` in `src/data/projects.ts`

**Files Updated:**
- `src/data/projects.ts` — `statusStyles`, `accentStyles`
- `src/components/Topbar.tsx`
- `src/components/Sidebar.tsx`
- `src/components/Hero.tsx`
- `src/components/ProjectCard.tsx`
- `src/components/ProjectModal.tsx`
- `src/components/Toolbar.tsx` (also filtered status options to Beta/Planned only)
- `src/components/common.tsx` (`Avatar` ring/indicator)

**Build:** 431 KB (174 KB gzipped)

---

## Phase 4: Enhanced UX (Medium Priority)

### 4.1 Search Highlighting
Highlight matched terms in search results (ProjectCard, Toolbar results).

### 4.2 Keyboard Shortcuts Help
Press `?` to show modal with all shortcuts:
- `/` — Focus search
- `Esc` — Close modal/drawer
- `←/→` — Navigate projects (in modal)
- `s` — Save/unsave (when focused)

### 4.3 Project Analytics
Track events (privacy-friendly, no cookies):
- Project card click → "Kunjungi Project"
- External link clicks (GitHub, repo)
- Search queries (anonymized)
- Filter usage

**Options:** Plausible, Umami, or custom lightweight endpoint.

---

## Phase 5: Contact Form (Low Priority)

> **Note:** User decided to keep mailto for now. Revisit if needed.

**Implementation when needed:**
- Modal-based form (Formspree/Netlify Forms/EmailJS)
- Fields: Name, Email, Subject (dropdown), Message
- Honeypot + rate limiting
- Toast confirmation
- Replace mailto links in Sidebar, Hero, Topbar

---

## Phase 6: PWA & Performance (Low Priority)

### 6.1 PWA Support
- `manifest.json` (name, icons, theme_color, display: standalone)
- Service worker (Workbox via Vite plugin)
- Offline caching for static assets

### 6.2 Image Optimization
- Convert avatar to WebP/AVIF
- Responsive images (`<picture>` with srcset)
- Lazy loading (already native with `loading="lazy"`)

### 6.3 Bundle Analysis
- `vite-bundle-analyzer` to check chunk sizes
- Code splitting for modal (dynamic import)

---

## Phase 7: Internationalization (Future)

- English translation toggle
- i18n structure for all UI strings
- RTL support (not needed for ID/EN)

---

## Dependency Considerations

| Feature | New Dependencies | Size Impact |
|---------|------------------|-------------|
| react-helmet-async | `react-helmet-async` | ~3 KB |
| Dark mode | None (CSS only) | 0 KB |
| Analytics | `plausible-tracker` or custom | ~1-5 KB |
| PWA | `vite-plugin-pwa` + Workbox | ~15 KB |
| i18n | `i18next` + `react-i18next` | ~15 KB |

**Current bundle:** ~430 KB (175 KB gzipped) — keep additions minimal.

---

## Milestone Tracking

| Milestone | Target | Status |
|-----------|--------|--------|
| Add project URLs | Week 1 | ✅ URLs done · `repoUrl` pending |
| Fix status filters | Week 1 | ✅ Done (2026-06-12, +Progress 2026-12-10) |
| Dynamic featured project | Week 1 | ✅ Done (2026-06-12) |
| SEO meta tags (OG, Twitter) | Week 2 | 🔄 Planned |
| JSON-LD structured data | Week 2 | 🔄 Planned |
| Dark mode | Week 3 | ✅ Done (2026-06-12) |
| Dark mode semantic refactor | Week 3 | ✅ Done (2026-06-12) |
| Search highlighting | Week 4 | 🔄 Planned |
| Keyboard shortcuts help | Week 4 | 🔄 Planned |
| Analytics | Month 2 | 📋 Backlog |
| Contact form | Month 2 | 📋 Backlog |
| PWA | Month 3 | 📋 Backlog |
| i18n | Month 3+ | 📋 Backlog |

---

## Notes

- **Priority order** reflects user value vs. effort
- **URLs for projects** sudah terisi (9/11); `repoUrl` dan tombol "Lihat Kode" masih pending
- **Dark mode** is independent, can be done anytime
- **SEO** becomes critical once project URLs exist
- Keep bundle size < 500 KB gzipped as constraint
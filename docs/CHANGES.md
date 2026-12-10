# Changelog

All notable changes to Tjahwinong landing page.

---

## [Unreleased] - 2026-12-10

### Contact Email Update
- Replaced `halo@tjahwinong.id` → `ngobrol@kaderjenengan.xyz` across the app and docs

| File | Changes |
|------|---------|
| `src/App.tsx` | Footer mailto link |
| `src/components/Sidebar.tsx` | Collaboration CTA + mail icon mailto |
| `src/components/Hero.tsx` | "Kenalan dulu" mailto link |
| `docs/PROJECT.md`, `docs/README.md` | Contact/email references |

### Status Filter — Progress
- Added `Progress` option to the status filter (`src/components/Toolbar.tsx:30-35`)
- `html-css-guide` (status `Progress`) is now filterable; previously only visible under "Semua status"

### Project URL Fix
- Corrected `html-css-guide` URL: `https://html-css-guide.kaderjenengan.xyz` → `https://htmlcss.kaderjenengan.xyz` (`src/data/projects.ts:110`)
- Matches the live domain used by `html-css-crash-course`

### Documentation Sync
- `docs/PROJECT.md`: inventory updated to 11 projects, correct statuses, added `Lupa`, removed `word-excel`, added URL column, `url`/`featured` fields, and `Progress` status
- `docs/ROADMAP.md`: marked 1.1 (URLs) and 1.2 (status filter) as done; updated milestone table and notes
- `docs/README.md`: updated current status and trimmed completed items from Next Steps
- `docs/README_Project.md`: corrected category counts, total (11 projects), status filter, and doc links

### Files Modified

| File | Changes |
|------|---------|
| `src/components/Toolbar.tsx` | Added `Progress` status option |
| `src/data/projects.ts` | Fixed `html-css-guide` URL |
| `docs/PROJECT.md` | Inventory, data model, status types, features |
| `docs/ROADMAP.md` | 1.1/1.2 done, milestones, notes |
| `docs/README.md` | Current status, next steps, notes |
| `docs/README_Project.md` | Category counts, total, status filter, doc links |
| `docs/CHANGES.md` | This changelog entry |

### Build Verification
```bash
npm run build
# ✓ built in 2.52s
# dist/index.html  434.53 kB │ gzip: 175.04 kB
```

---

## [Unreleased] - 2026-06-12

### Branding Changes
- **Renamed "rakahub" → "tjahwinong"** across all files:
  - `index.html`: meta description, page title
  - `src/App.tsx`: localStorage key (`rakahub.saved.v1` → `tjahwinong.saved.v1`)
  - `src/components/Sidebar.tsx`: email links (mailto), copyright notice
  - `src/components/Hero.tsx`: email link in CTA button
  - `src/components/common.tsx`: Brand component logo text ("rakahub" → "tjahwinong" with "hwinong" accent color)

- **Renamed author "Raka Putra" → "L. Haryanto"**:
  - `src/components/Sidebar.tsx`: profile name
  - `src/components/Hero.tsx`: author byline
  - `src/components/common.tsx`: Avatar alt text

### Project Status Updates
- **All "Live" projects → "Beta"** (7 projects)
- **All "Completed" projects → "Beta"** (4 projects)
- **"Planned" projects unchanged** (3 projects: tantangan-excel, tantangan-word, word-excel)
- **"word-excel" explicitly set to "Planned"** (was "Completed")

**Status distribution after changes:**
| Status | Count |
|--------|-------|
| Beta | 9 |
| Planned | 3 |
| Live | 0 |
| Completed | 0 |

### Files Modified

| File | Changes |
|------|---------|
| `index.html` | Meta description, title |
| `src/App.tsx` | STORAGE_KEY constant, footer email link |
| `src/components/Sidebar.tsx` | 2 mailto links, copyright text |
| `src/components/Hero.tsx` | 1 mailto link |
| `src/components/common.tsx` | Brand logo text, Avatar alt text |
| `src/data/projects.ts` | 11 status field updates, word-excel status |

### Build Verification
```bash
npm run build
# ✓ built in 2.45s
# dist/index.html  429.98 kB │ gzip: 175.19 kB
```

---

## [Unreleased] - 2026-06-12 (continued)

### Dynamic Featured Project
- Added `featured?: boolean` field to Project interface (`src/data/projects.ts:22`)
- Marked "Orkestra" as featured project
- Updated selection logic in `src/App.tsx:52-54` with priority:
  1. First project with `featured: true`
  2. First non-Planned project
  3. First project overall (fallback)

### Dark Mode
- Added dark theme CSS variables in `src/index.css` (`[data-theme="dark"]` selector)
- Created `src/components/ThemeToggle.tsx` with animated sun/moon icons
- Added theme state management in `src/App.tsx`:
  - `theme` state (light/dark) with localStorage persistence
  - `toggleTheme()` function
  - Effect to apply `data-theme` attribute to `<html>`
- Integrated ThemeToggle in:
  - `src/components/Topbar.tsx` (desktop header)
  - `src/components/Sidebar.tsx` (desktop sidebar + mobile drawer)
- Dark mode colors adjusted for contrast (WCAG AA)
- Respects `prefers-color-scheme` on first visit

### Files Modified

| File | Changes |
|------|---------|
| `src/data/projects.ts` | Added `featured` field, marked Orkestra |
| `src/App.tsx` | Theme state, persistence, toggle, pass to components |
| `src/index.css` | Dark theme CSS variables, selection styles |
| `src/components/ThemeToggle.tsx` | New component |
| `src/components/Topbar.tsx` | Accept theme/toggle, add ThemeToggle button |
| `src/components/Sidebar.tsx` | Accept theme/toggle, add ThemeToggle button |

### Build Verification
```bash
npm run build
# ✓ built in 2.35s
# dist/index.html  433.31 kB │ gzip: 176.04 kB
```

---

## [Unreleased] - 2026-06-12 (continued)

### Dark Mode — Semantic Color Refactor
- Replaced all hardcoded colors with semantic Tailwind classes mapping to CSS variables
- Updated `statusStyles` and `accentStyles` in `src/data/projects.ts` to use semantic classes
- All components now use: `bg-card`, `bg-paper`, `bg-line`, `text-ink`, `text-muted`, `border-line`, `bg-sage`, `bg-butter`, etc.
- Dark mode now works correctly across all components (cards, navbar, modals, sidebar, toolbar)

### Files Modified (Dark Mode Refactor)

| File | Changes |
|------|---------|
| `src/index.css` | Dark theme CSS variables already present |
| `src/data/projects.ts` | `statusStyles`, `accentStyles` → semantic classes |
| `src/components/Topbar.tsx` | All colors → semantic (`bg-paper`, `bg-card`, `text-ink`, `text-muted`, `border-line`) |
| `src/components/Sidebar.tsx` | All colors → semantic; `CountPill`, `NavItem`, profile card, CTA section |
| `src/components/Hero.tsx` | All colors → semantic; decorative elements, buttons, stats, featured card |
| `src/components/ProjectCard.tsx` | Card, tags, footer button → semantic; planned/active variants |
| `src/components/ProjectModal.tsx` | Overlay, header, content, tags, planned notice, footer → semantic |
| `src/components/Toolbar.tsx` | Search input, select, chips, reset button → semantic; status options filtered |
| `src/components/common.tsx` | `Avatar` ring/online indicator → semantic |
| `src/components/Icon.tsx` | Added `sun` / `moon` icons |

### Build Verification
```bash
npm run build
# ✓ built in 2.54s
# dist/index.html  431.24 kB │ gzip: 174.49 kB
```

---

## [Unreleased] - 2026-12-07

### Project URLs & Data Updates
- Added `url?: string` field to Project interface (`src/data/projects.ts:24`)
- Added "Progress" status type (`src/data/projects.ts:5`)
- Updated all project URLs to use `kaderjenengan.xyz` domain (fix typo from `kaderjengengan.xyz`):

| Project | URL | Status |
|---------|-----|--------|
| livejs | https://livejs.kaderjenengan.xyz | Beta |
| html-css-guide | https://htmlcss.kaderjenengan.xyz | Progress |
| html-css-crash-course | https://htmlcss.kaderjenengan.xyz | Beta |
| linux-command | https://linux-command.kaderjenengan.xyz | Beta |
| sql | — | Planned |
| latihan-ngetik | https://ngetik.kaderjenengan.xyz | Beta |
| word-excel | **Removed** (replaced by tantangan-excel) | — |
| bojo | https://bojo.kaderjenengan.xyz | Beta |
| orkestra | https://orkestra.kaderjenengan.xyz | Beta |
| tantangan-excel | https://tantangan-excel.kaderjenengan.xyz | **Beta** (was Planned) |
| tantangan-word | — | Planned |

- Moved `tantangan-excel` from `roadmap` → `productivity` category
- Marked `orkestra` and `tantangan-excel` as `featured: true`
- Updated `orkestra` description: now "fraktal warna interaktif" (was color palette tool)
- Added "Iseng" tag to `bojo` project
- Changed `sql` status: Beta → Planned

### ProjectCard — Dual Button Actions
- Added "Detail" button → opens modal (longDescription, highlights, tags)
- Added "Kunjungi Project" button → opens project URL in new tab (`target="_blank" rel="noopener,noreferrer`)
- "Kunjungi Project" only renders when `project.url` exists
- Fixed: `onVisit` prop was defined but not destructured in component

### Theme Default — Light Mode
- Changed default theme from `prefers-color-scheme: dark` → `"light"` in `loadTheme()` (`src/App.tsx:26`)
- User preference in localStorage still respected

### Files Modified

| File | Changes |
|------|---------|
| `src/data/projects.ts` | Added `url` field, `Progress` status, 11 project updates, removed word-excel, updated statusStyles for Progress |
| `src/components/ProjectCard.tsx` | Added `onVisit` prop, dual buttons (Detail + Kunjungi Project) |
| `src/App.tsx` | Pass `onVisit` to ProjectCard, default theme = light |
| `docs/CHANGES.md` | This changelog entry |

### Build Verification
```bash
npm run build
# ✓ built in 2.45s
# dist/index.html  431.83 kB │ gzip: 174.50 kB
```

---

## Previous History

### Original Project (rakahub)
- Initial implementation with 12 projects
- Categories: coding, productivity, fun, roadmap
- Statuses: Live, Beta, Completed, Planned
- Features: search, filter, save, modal, sidebar, animations
- Single-file Vite build

---
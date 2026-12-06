# Changelog

All notable changes to Tjahwinong landing page.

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

## Previous History

### Original Project (rakahub)
- Initial implementation with 12 projects
- Categories: coding, productivity, fun, roadmap
- Statuses: Live, Beta, Completed, Planned
- Features: search, filter, save, modal, sidebar, animations
- Single-file Vite build

---
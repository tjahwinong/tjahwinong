import { useEffect, useMemo, useRef, useState } from "react";
import { Hero } from "./components/Hero";
import { Icon } from "./components/Icon";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectModal } from "./components/ProjectModal";
import { Sidebar, type FilterCounts } from "./components/Sidebar";
import { Toolbar, type StatusFilter } from "./components/Toolbar";
import { Topbar } from "./components/Topbar";
import {
  accentStyles,
  categories,
  categoryById,
  projects,
  type CategoryFilter,
  type Project,
} from "./data/projects";
import { cn } from "./utils/cn";

const STORAGE_KEY = "tjahwinong.saved.v1";
const THEME_KEY = "tjahwinong.theme";

function loadTheme(): "light" | "dark" {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return "light";
  } catch {
    return "light";
  }
}

function loadSaved(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is string =>
        typeof id === "string" && projects.some((project) => project.id === id)
    );
  } catch {
    return [];
  }
}

interface ToastState {
  id: number;
  message: string;
  kind: "saved" | "removed";
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [saved, setSaved] = useState<string[]>(loadSaved);
  const [selected, setSelected] = useState<Project | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">(loadTheme);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get("search");
    if (searchParam) {
      setQuery(searchParam);
    }
  }, []);

  const featured = projects.find((project) => project.featured) ??
    projects.find((project) => project.status !== "Planned") ??
    projects[0];

  const counts: FilterCounts = useMemo(
    () => ({
      all: projects.length,
      coding: projects.filter((project) => project.category === "coding").length,
      productivity: projects.filter(
        (project) => project.category === "productivity"
      ).length,
      fun: projects.filter((project) => project.category === "fun").length,
      roadmap: projects.filter((project) => project.category === "roadmap").length,
      saved: saved.length,
    }),
    [saved]
  );

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (activeFilter === "saved" && !saved.includes(project.id)) return false;
      if (
        activeFilter !== "all" &&
        activeFilter !== "saved" &&
        project.category !== activeFilter
      )
        return false;
      if (status !== "all" && project.status !== status) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        project.name,
        project.description,
        project.longDescription,
        categoryById(project.category).label,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [activeFilter, query, status, saved]);

  const groups = useMemo(
    () =>
      categories
        .map((category) => ({
          category,
          items: filteredProjects.filter(
            (project) => project.category === category.id
          ),
        }))
        .filter((group) => group.items.length > 0),
    [filteredProjects]
  );

  const hasFilters =
    query.trim().length > 0 || status !== "all" || activeFilter !== "all";

  const activeLabel =
    activeFilter === "all"
      ? "Semua project"
      : activeFilter === "saved"
        ? "Tersimpan"
        : categoryById(activeFilter).navLabel;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      /* penyimpanan tidak tersedia */
    }
  }, [saved]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* penyimpanan tidak tersedia */
    }
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const isOpen = Boolean(selected) || drawerOpen;
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected, drawerOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (selected || drawerOpen) return;
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected, drawerOpen]);

  const focusSearch = () => {
    const input = searchRef.current;
    input?.focus({ preventScroll: true });
    input?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const toggleSave = (project: Project) => {
    const exists = saved.includes(project.id);
    setSaved(
      exists
        ? saved.filter((id) => id !== project.id)
        : [...saved, project.id]
    );
    setToast({
      id: Date.now(),
      kind: exists ? "removed" : "saved",
      message: exists
        ? `${project.name} dihapus dari tersimpan`
        : `${project.name} disimpan untuk nanti`,
    });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const updateQuery = (value: string) => {
    setQuery(value);
    const params = new URLSearchParams(window.location.search);
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }
    window.history.replaceState({}, "", `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const resetFilters = () => {
    setActiveFilter("all");
    updateQuery("");
    setStatus("all");
  };

  const handleSidebarSelect = (filter: CategoryFilter) => {
    setActiveFilter(filter);
    setDrawerOpen(false);
    if (window.innerWidth < 1024) {
      window.setTimeout(() => {
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  };

  const activeCategory =
    activeFilter !== "all" && activeFilter !== "saved"
      ? categoryById(activeFilter)
      : null;
  const emptySaved =
    filteredProjects.length === 0 &&
    activeFilter === "saved" &&
    saved.length === 0;

  return (
    <div className="min-h-screen bg-paper">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] border-r border-line lg:block">
        <Sidebar
          active={activeFilter}
          onSelect={handleSidebarSelect}
          counts={counts}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </aside>

      <div className="lg:pl-[272px]">
        <Topbar
          activeLabel={activeLabel}
          totalProjects={projects.length}
          onOpenMenu={() => setDrawerOpen(true)}
          onFocusSearch={focusSearch}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="mx-auto w-full max-w-[1280px] px-4 pb-14 pt-4 sm:px-6 sm:pt-6 lg:px-9 lg:pt-7">
          <Hero
            featured={featured}
            savedCount={saved.length}
            onOpenProject={setSelected}
            onExplore={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          />

          <section
            id="projects"
            className="mt-7 scroll-mt-20 sm:mt-8"
            aria-label="Daftar project"
          >
            <Toolbar
              query={query}
              onQueryChange={updateQuery}
              status={status}
              onStatusChange={setStatus}
              active={activeFilter}
              onSelectFilter={setActiveFilter}
              counts={counts}
              filteredCount={filteredProjects.length}
              totalCount={projects.length}
              hasFilters={hasFilters}
              onReset={resetFilters}
              searchRef={searchRef}
            />

            {activeCategory && (
              <p className="mt-3 px-1 text-[10.5px] leading-relaxed text-[#92988e]">
                {activeCategory.description}
              </p>
            )}

            {filteredProjects.length > 0 ? (
              <div className="mt-6 space-y-8">
                {groups.map((group) => {
                  const accent = accentStyles[group.category.accent];
                  return (
                    <section
                      key={group.category.id}
                      aria-labelledby={`group-${group.category.id}`}
                    >
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "grid h-7 w-7 place-items-center rounded-lg border",
                              accent.tile,
                              accent.text
                            )}
                          >
                            <Icon
                              name={group.category.icon}
                              className="h-3.5 w-3.5"
                            />
                          </span>
                          <h3
                            id={`group-${group.category.id}`}
                            className="text-[13.5px] font-semibold tracking-[-0.015em] text-ink"
                          >
                            {group.category.label}
                          </h3>
                          <span className="rounded-md border border-[#e7e5dc] bg-white px-1.5 py-0.5 text-[9px] font-medium tabular-nums text-[#8f958b]">
                            {group.items.length}
                          </span>
                        </div>
                        <p className="hidden max-w-[46ch] truncate text-[10.5px] text-[#92988e] lg:block">
                          {group.category.description}
                        </p>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {group.items.map((project, index) => (
                          <ProjectCard
                            key={project.id}
                            project={project}
                            saved={saved.includes(project.id)}
                            index={index}
                            onOpen={setSelected}
                            onToggleSave={toggleSave}
                            onVisit={(url) => window.open(url, "_blank", "noopener,noreferrer")}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-[#dcd8ca] bg-white/60 px-6 py-12 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-[#e6e3d8] bg-white text-[#8b9187] shadow-soft">
                  <Icon
                    name={emptySaved ? "star" : "search"}
                    className="h-5 w-5"
                  />
                </span>
                <h3 className="mt-3.5 text-[15px] font-semibold tracking-[-0.02em] text-ink">
                  {emptySaved
                    ? "Belum ada project tersimpan"
                    : "Project tidak ditemukan"}
                </h3>
                <p className="mx-auto mt-1.5 max-w-xs text-[11.5px] leading-relaxed text-muted">
                  {emptySaved
                    ? "Tekan ikon bintang pada kartu project untuk menyimpannya di sini."
                    : "Coba kata kunci lain, atau longgarkan filter kategori dan status."}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[11px] font-semibold text-white transition hover:bg-[#343d34] active:scale-[0.98]"
                >
                  <Icon name="arrow-right" className="h-3.5 w-3.5" />
                  {emptySaved ? "Jelajahi semua project" : "Reset pencarian"}
                </button>
              </div>
            )}
          </section>

          <footer className="mt-12 border-t border-[#e4e1d7] pt-5">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink text-[#f5f3ea]">
                  <Icon name="sparkles" className="h-3.5 w-3.5" />
                </span>
                <p className="text-[10.5px] leading-relaxed text-[#8f958b]">
                  Dibuat dengan kopi &amp; rasa penasaran.
                  <span className="mx-1 text-[#c6c3b7]">·</span>
                  Diperbarui Mei 2026
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub Raka"
                  className="grid h-7 w-7 place-items-center rounded-lg border border-[#e5e2d8] bg-white text-[#8b9187] transition hover:text-ink"
                >
                  <Icon name="github" className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Instagram Raka"
                  className="grid h-7 w-7 place-items-center rounded-lg border border-[#e5e2d8] bg-white text-[#8b9187] transition hover:text-ink"
                >
                  <Icon name="instagram" className="h-3.5 w-3.5" />
                </a>
                <a
                  href="mailto:ngobrol@kaderjenengan.xyz"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#e5e2d8] bg-white px-2.5 py-1.5 text-[10px] font-medium text-[#7b8177] transition hover:text-ink"
                >
                  <Icon name="mail" className="h-3 w-3" />
                  Sapa saya
                </a>
                <button
                  type="button"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  aria-label="Kembali ke atas halaman"
                  className="grid h-7 w-7 place-items-center rounded-lg border border-[#e5e2d8] bg-white text-[#8b9187] transition hover:text-ink"
                >
                  <Icon
                    name="chevron-down"
                    className="h-3.5 w-3.5 rotate-180"
                  />
                </button>
              </div>
            </div>
          </footer>
        </main>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 animate-fade-in bg-[#20261f]/35 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="absolute inset-y-0 left-0 w-[86%] max-w-[320px] animate-drawer border-r border-line bg-white shadow-float"
          >
            <Sidebar
              active={activeFilter}
              onSelect={handleSidebarSelect}
              counts={counts}
              onClose={() => setDrawerOpen(false)}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          </div>
        </div>
      )}

      {selected && (
        <ProjectModal
          project={selected}
          saved={saved.includes(selected.id)}
          onClose={() => setSelected(null)}
          onToggleSave={toggleSave}
          onVisit={(url) => window.open(url, "_blank", "noopener,noreferrer")}
        />
      )}

      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 animate-toast items-center gap-2.5 rounded-xl border border-[#343d34] bg-[#232a23] py-2.5 pl-2.5 pr-4 text-white shadow-float"
        >
          <span
            className={cn(
              "grid h-6 w-6 place-items-center rounded-lg",
              toast.kind === "saved"
                ? "bg-[#e8d9a5] text-[#5c4c1c]"
                : "bg-[#465046] text-[#d9ded6]"
            )}
          >
            <Icon
              name={toast.kind === "saved" ? "star" : "close"}
              className={cn("h-3 w-3", toast.kind === "saved" && "fill-current")}
              strokeWidth={2}
            />
          </span>
          <span className="whitespace-nowrap text-[11px] font-medium">
            {toast.message}
          </span>
        </div>
      )}
    </div>
  );
}

import {
  accentStyles,
  categories,
  projects,
  type Project,
} from "../data/projects";
import { cn } from "../utils/cn";
import { Avatar, StatusBadge } from "./common";
import { Icon } from "./Icon";

interface HeroProps {
  featured: Project;
  savedCount: number;
  onOpenProject: (project: Project) => void;
  onExplore: () => void;
}

const readyCount = projects.filter(
  (project) => project.status !== "Planned"
).length;

export function Hero({
  featured,
  savedCount,
  onOpenProject,
  onExplore,
}: HeroProps) {
  const accent = accentStyles[featured.accent];

  return (
    <section className="relative animate-fade-up overflow-hidden rounded-[26px] border border-[#e5e2d7] bg-[#f2efe5]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dot-grid opacity-[0.22]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#dbe9d3]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-[#f6dfce]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute right-1/4 top-8 h-24 w-24 rounded-full border border-white/60"
      />

      <div className="relative grid items-center gap-8 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[1.35fr_0.85fr] lg:px-10 lg:py-9">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8" ringClass="ring-white/90" />
              <p className="text-[11.5px] text-muted">
                <span className="font-semibold text-ink">L. Haryanto</span>
                <span className="mx-1 text-[#c0bcae]">·</span>
                front-end learner
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d7e4d2] bg-white/70 px-2 py-[3px] text-[9.5px] font-medium text-[#5b7d62] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-dot rounded-full bg-[#75a47d]" />
              Terbuka untuk kolaborasi
            </span>
          </div>

          <h1 className="mt-4 max-w-[600px] text-[29px] font-semibold leading-[1.13] tracking-[-0.045em] text-ink sm:text-[38px] lg:text-[41px]">
            Ruang kecil untuk semua{" "}
            <span className="rounded-[7px] bg-[#dce9d4] px-1.5 [box-decoration-break:clone]">
              project
            </span>{" "}
            yang saya bangun.
          </h1>

          <p className="mt-3.5 max-w-[510px] text-[12.5px] leading-[1.7] text-[#6d746a] sm:text-[13px]">
            Eksperimen belajar, alat produktivitas, dan hal-hal seru yang lahir
            dari rasa penasaran. Silakan jelajahi — semua gratis dan terbuka
            untuk dicoba.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2.5 text-[11.5px] font-semibold text-white shadow-[0_8px_18px_-12px_rgba(32,38,31,0.8)] transition hover:bg-[#353e35] active:scale-[0.98]"
            >
              Jelajahi project
              <Icon name="arrow-right" className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
            <a
              href="mailto:halo@tjahwinong.id?subject=Halo!"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#e0ddd1] bg-white/70 px-3.5 py-2.5 text-[11.5px] font-semibold text-ink backdrop-blur-sm transition hover:border-[#c9c5b6] hover:bg-white active:scale-[0.98]"
            >
              <Icon name="user" className="h-3.5 w-3.5" />
              Kenalan dulu
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#e3e0d4]/80 pt-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[15px] font-semibold tabular-nums tracking-[-0.02em] text-ink">
                {projects.length}
              </span>
              <span className="text-[10.5px] text-muted">project</span>
            </div>
            <span className="h-3 w-px bg-[#d8d4c5]" />
            <div className="flex items-baseline gap-1.5">
              <span className="text-[15px] font-semibold tabular-nums tracking-[-0.02em] text-ink">
                {categories.length}
              </span>
              <span className="text-[10.5px] text-muted">kategori</span>
            </div>
            <span className="h-3 w-px bg-[#d8d4c5]" />
            <div className="flex items-baseline gap-1.5">
              <span className="text-[15px] font-semibold tabular-nums tracking-[-0.02em] text-ink">
                {readyCount}
              </span>
              <span className="text-[10.5px] text-muted">siap dicoba</span>
            </div>
            <span className="hidden h-3 w-px bg-[#d8d4c5] sm:block" />
            <div className="hidden items-baseline gap-1.5 sm:flex">
              <span className="text-[15px] font-semibold tabular-nums tracking-[-0.02em] text-ink">
                {savedCount}
              </span>
              <span className="text-[10.5px] text-muted">favorit</span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-1 w-full max-w-[320px] lg:mt-0 lg:block lg:max-w-[290px]">
          <div
            aria-hidden="true"
            className={cn(
              "absolute -left-7 top-24 grid h-11 w-11 -rotate-6 place-items-center rounded-xl border bg-white/80 shadow-soft backdrop-blur-sm",
              accent.tile,
              accent.text
            )}
          >
            <Icon name="code" className="h-4 w-4" />
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-4 top-2 h-3 w-3 rotate-12 rounded-[3px] bg-[#c9a86a]/50"
          />

          <button
            type="button"
            onClick={() => onOpenProject(featured)}
            className="group relative block w-full -rotate-[1.6deg] rounded-2xl border border-white/90 bg-white/85 p-4 text-left shadow-[0_18px_40px_-24px_rgba(32,38,31,0.5)] backdrop-blur-md transition-all duration-300 hover:rotate-0 hover:bg-white hover:shadow-lift"
            aria-label={`Lihat detail project ${featured.name}`}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#989d93]">
                <span className="h-1.5 w-1.5 animate-dot rounded-full bg-[#7ca683]" />
                Sedang dikerjakan
              </span>
              <Icon
                name="arrow-up-right"
                className="h-3.5 w-3.5 text-[#b2b6ac] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
              />
            </div>

            <div className="mt-3.5 flex items-center gap-2.5">
              <span
                className={cn(
                  "grid h-9 w-9 place-items-center rounded-xl border",
                  accent.tile,
                  accent.text
                )}
              >
                <Icon name={featured.icon} className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[14.5px] font-semibold leading-none tracking-[-0.02em] text-ink">
                  {featured.name}
                </p>
                <p className="mt-1.5 text-[10px] leading-none text-muted">
                  {featured.tags.slice(0, 2).join(" · ")}
                </p>
              </div>
              <StatusBadge status={featured.status} className="ml-auto" />
            </div>

            <p className="mt-3 line-clamp-2 text-[10.5px] leading-relaxed text-[#7b8177]">
              {featured.description}
            </p>

            <div className="mt-3.5">
              <div className="flex items-center justify-between text-[9px] font-medium">
                <span className="text-[#989d93]">Progres project</span>
                <span className="tabular-nums text-[#5b7d62]">68%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#efede4]">
                <div
                  className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#a9c4a4] to-[#6f9877]"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="mt-3.5 flex items-center justify-between border-t border-[#efede5] pt-3">
              <span className="text-[9.5px] text-[#9ba095]">
                Diperbarui Mei 2026
              </span>
              <span className="rounded-md border border-[#e7e4d9] bg-[#faf8f2] px-1.5 py-1 text-[9px] font-semibold text-[#787f74] transition group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                Lihat detail
              </span>
            </div>
          </button>

          <div className="absolute -bottom-4 -left-3 flex -rotate-2 items-center gap-2 rounded-xl border border-[#e5e2d7] bg-white/90 px-2.5 py-2 shadow-soft backdrop-blur-sm">
            <span className="grid h-6 w-6 place-items-center rounded-lg bg-[#232a23] text-[#f2efe5]">
              <Icon name="layers" className="h-3 w-3" />
            </span>
            <div className="text-[9px] leading-tight text-muted">
              <p className="font-semibold text-ink">{projects.length} project</p>
              <p>{categories.length} kategori</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

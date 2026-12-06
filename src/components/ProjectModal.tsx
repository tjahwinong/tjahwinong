import { useEffect, useRef } from "react";
import {
  accentStyles,
  categoryById,
  statusStyles,
  type Project,
} from "../data/projects";
import { cn } from "../utils/cn";
import { StatusBadge } from "./common";
import { Icon } from "./Icon";

interface ProjectModalProps {
  project: Project;
  saved: boolean;
  onClose: () => void;
  onToggleSave: (project: Project) => void;
}

export function ProjectModal({
  project,
  saved,
  onClose,
  onToggleSave,
}: ProjectModalProps) {
  const accent = accentStyles[project.accent];
  const category = categoryById(project.category);
  const closeRef = useRef<HTMLButtonElement>(null);
  const planned = project.status === "Planned";

  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div
        className="absolute inset-0 animate-fade-in bg-[#20261f]/35 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative flex max-h-[92dvh] w-full animate-sheet-in flex-col overflow-hidden rounded-t-3xl border border-line bg-white shadow-float sm:max-w-[540px] sm:rounded-3xl"
      >
        <div className={cn("relative overflow-hidden px-5 pb-5 pt-5 sm:px-6", accent.soft)}>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-dot-grid opacity-[0.35]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-14 h-40 w-40 rounded-full border border-white/70"
          />
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-7 h-24 w-24 rounded-full border border-white/60"
          />
          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "grid h-12 w-12 place-items-center rounded-2xl border bg-white/80 shadow-soft",
                  accent.tile,
                  accent.text
                )}
              >
                <Icon name={project.icon} className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div>
                <p className="flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8e948a]">
                  <span className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
                  {category.label}
                  <span className="text-[#c5c2b6]">/</span>
                  {project.year}
                </p>
                <p className="mt-1 text-[10.5px] font-medium text-muted">
                  Pratinjau project
                </p>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau project"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/80 bg-white/80 text-[#6f766c] shadow-sm transition hover:bg-white hover:text-ink active:scale-95"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 pt-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} />
            {planned ? (
              <span className="rounded-full border border-[#e6e1d4] bg-[#faf7ee] px-2 py-[3px] text-[10px] font-medium text-[#94836a]">
                Dalam rencana
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#e6e1d4] bg-[#faf7ee] px-2 py-[3px] text-[10px] font-medium text-[#94836a]">
                <Icon name="check" className="h-2.5 w-2.5" strokeWidth={2.2} />
                Bisa diakses
              </span>
            )}
          </div>

          <h2
            id="project-modal-title"
            className="mt-3 text-[25px] font-semibold leading-tight tracking-[-0.035em] text-ink"
          >
            {project.name}
          </h2>
          <p className="mt-2.5 text-[13px] leading-[1.7] text-muted">
            {project.longDescription}
          </p>

          <div className="mt-5 rounded-2xl border border-[#eeede5] bg-[#fbfaf6] p-4">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9ba095]">
              Yang ada di dalam
            </p>
            <ul className="mt-2.5 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-[12px] leading-snug text-[#535b50]"
                >
                  <span
                    className={cn(
                      "mt-px grid h-4 w-4 shrink-0 place-items-center rounded-full border bg-white",
                      accent.tile,
                      accent.text
                    )}
                  >
                    <Icon name="check" className="h-2.5 w-2.5" strokeWidth={2.4} />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#ebe9e0] bg-white px-2 py-[4px] text-[10px] font-medium text-[#7c8278]"
              >
                #{tag.replace(/\s+/g, "")}
              </span>
            ))}
          </div>

          {planned && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-dashed border-[#ddd5ef] bg-[#f7f4fc] p-3.5">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white text-[#7d6ea9]">
                <Icon name="bell" className="h-3.5 w-3.5" />
              </span>
              <p className="text-[11.5px] leading-relaxed text-[#6f648c]">
                Project ini masih dalam tahap rencana. Simpan dulu, nanti kamu
                bisa menemukannya lagi di menu <strong>Tersimpan</strong>.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line bg-white px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[9.5px] uppercase tracking-[0.14em] text-[#a3a89e]">
              Status
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-ink">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  statusStyles[project.status].dot
                )}
              />
              {project.status === "Planned"
                ? "Sedang disusun"
                : project.status === "Completed"
                  ? "Sudah selesai"
                  : "Bisa dicoba sekarang"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(project)}
              aria-pressed={saved}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-semibold transition active:scale-[0.98]",
                saved
                  ? "border-[#e5d8a9] bg-[#fcf6e1] text-[#977c33]"
                  : "border-[#e2e0d7] bg-white text-muted hover:bg-[#f8f7f2] hover:text-ink"
              )}
            >
              <Icon
                name="star"
                className={cn("h-3.5 w-3.5", saved && "fill-[#e7cd82]")}
              />
              {saved ? "Tersimpan" : "Simpan"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[11px] font-semibold text-white transition hover:bg-[#343d34] active:scale-[0.98]"
            >
              Selesai
              <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

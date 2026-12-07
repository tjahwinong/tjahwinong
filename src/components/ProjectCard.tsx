import {
  accentStyles,
  categoryById,
  type Project,
} from "../data/projects";
import { cn } from "../utils/cn";
import { StatusBadge } from "./common";
import { Icon } from "./Icon";

interface ProjectCardProps {
  project: Project;
  saved: boolean;
  index: number;
  onOpen: (project: Project) => void;
  onToggleSave: (project: Project) => void;
  onVisit: (url: string) => void;
}

export function ProjectCard({
  project,
  saved,
  index,
  onOpen,
  onToggleSave,
  onVisit,
}: ProjectCardProps) {
  const accent = accentStyles[project.accent];
  const category = categoryById(project.category);
  const planned = project.status === "Planned";

  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl border p-[18px] transition-all duration-300 animate-fade-up",
        planned
          ? "border-dashed border-butter bg-butter/20 hover:border-butter-deep"
          : "border-line bg-card hover:border-line",
        "shadow-soft hover:-translate-y-1 hover:shadow-lift"
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            "relative grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-[1.04]",
            accent.tile,
            accent.text
          )}
        >
          <Icon name={project.icon} className="h-[19px] w-[19px]" strokeWidth={1.8} />
          {planned && (
            <span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full border border-butter bg-card text-butter-deep">
              <Icon name="clock" className="h-2.5 w-2.5" strokeWidth={2} />
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <StatusBadge status={project.status} />
          <button
            type="button"
            onClick={() => onToggleSave(project)}
            aria-pressed={saved}
            aria-label={
              saved
                ? `Hapus ${project.name} dari project tersimpan`
                : `Simpan ${project.name} ke project tersimpan`
            }
            title={saved ? "Hapus dari tersimpan" : "Simpan project"}
            className={cn(
              "grid h-7 w-7 place-items-center rounded-lg transition hover:bg-line active:scale-90",
              saved ? "text-butter-deep" : "text-muted hover:text-muted"
            )}
          >
            <Icon
              name="star"
              className={cn(
                "h-[14px] w-[14px] transition",
                saved && "animate-star fill-butter-deep"
              )}
              strokeWidth={1.9}
            />
          </button>
        </div>
      </div>

      <h4 className="mt-4 break-words text-[16.5px] font-semibold leading-tight tracking-[-0.025em] text-ink">
        {project.name}
      </h4>
      <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-[1.65] text-muted">
        {project.description}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {project.tags.slice(0, 3).map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              const query = tag.replace(/\s+/g, "");
              window.location.href = `/?search=${encodeURIComponent(query)}`;
            }}
            className="rounded-md border border-line bg-paper px-1.5 py-[3px] text-[9.5px] font-medium leading-none text-muted transition hover:border-ink hover:text-ink hover:bg-card active:scale-95"
            aria-label={`Cari project dengan tag ${tag}`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-2 border-t border-line pt-3.5">
          <span className="flex min-w-0 items-center gap-1.5 text-[10px] text-muted">
            <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", accent.dot)} />
            <span className="truncate">{category.label}</span>
            <span className="text-muted">·</span>
            <span className="tabular-nums">{project.year}</span>
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className={cn(
                "group/btn inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10.5px] font-semibold transition-all duration-200 active:scale-[0.98]",
                "border-line bg-paper text-ink hover:border-ink hover:bg-ink hover:text-white"
              )}
            >
              Detail
              <Icon
                name="info"
                className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-px group-hover/btn:-translate-y-px"
                strokeWidth={2}
              />
            </button>

            {project.url && (
              <button
                type="button"
                onClick={() => onVisit(project.url!)}
                className={cn(
                  "group/btn inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10.5px] font-semibold transition-all duration-200 active:scale-[0.98]",
                  planned
                    ? "border-butter bg-card text-butter-deep hover:border-butter-deep hover:bg-butter/20"
                    : "border-ink bg-ink text-white hover:bg-ink-soft"
                )}
              >
                Kunjungi Project
                <Icon
                  name="arrow-up-right"
                  className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-px group-hover/btn:-translate-y-px"
                  strokeWidth={2}
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

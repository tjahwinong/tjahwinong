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
}

export function ProjectCard({
  project,
  saved,
  index,
  onOpen,
  onToggleSave,
}: ProjectCardProps) {
  const accent = accentStyles[project.accent];
  const category = categoryById(project.category);
  const planned = project.status === "Planned";

  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl border p-[18px] transition-all duration-300 animate-fade-up",
        planned
          ? "border-dashed border-[#ddd8ca] bg-[#fcfbf6] hover:border-[#c9c2ad]"
          : "border-line bg-white hover:border-[#d8d4c7]",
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
            <span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full border border-[#ddd5ef] bg-white text-[#8577ac]">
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
              "grid h-7 w-7 place-items-center rounded-lg transition hover:bg-[#f5f3eb] active:scale-90",
              saved ? "text-[#a98d3d]" : "text-[#b0b3ab] hover:text-[#8c9189]"
            )}
          >
            <Icon
              name="star"
              className={cn(
                "h-[14px] w-[14px] transition",
                saved && "animate-star fill-[#e7cd82]"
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
          <span
            key={tag}
            className="rounded-md border border-[#eeede5] bg-[#f8f7f2] px-1.5 py-[3px] text-[9.5px] font-medium leading-none text-[#81877c]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-2 border-t border-[#efede5] pt-3.5">
          <span className="flex min-w-0 items-center gap-1.5 text-[10px] text-[#9aa095]">
            <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", accent.dot)} />
            <span className="truncate">{category.label}</span>
            <span className="text-[#cbc9bf]">·</span>
            <span className="tabular-nums">{project.year}</span>
          </span>

          <button
            type="button"
            onClick={() => onOpen(project)}
            className={cn(
              "group/btn inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10.5px] font-semibold transition-all duration-200 active:scale-[0.98]",
              planned
                ? "border-[#e3ddcd] bg-white text-[#8b7f63] hover:border-[#c9c2ad] hover:bg-[#f6f2e7]"
                : "border-[#e2e0d7] bg-[#fbfaf6] text-ink hover:border-ink hover:bg-ink hover:text-white"
            )}
          >
            {planned ? "Lihat Rencana" : "Kunjungi Project"}
            <Icon
              name={planned ? "clock" : "arrow-up-right"}
              className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-px group-hover/btn:-translate-y-px"
              strokeWidth={2}
            />
          </button>
        </div>
      </div>
    </article>
  );
}

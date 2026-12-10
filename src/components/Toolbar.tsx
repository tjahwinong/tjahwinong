import type { RefObject } from "react";
import {
  accentStyles,
  categories,
  categoryById,
  type CategoryFilter,
  type Status,
} from "../data/projects";
import { cn } from "../utils/cn";
import { Icon } from "./Icon";
import type { FilterCounts } from "./Sidebar";

export type StatusFilter = "all" | Status;

interface ToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  active: CategoryFilter;
  onSelectFilter: (filter: CategoryFilter) => void;
  counts: FilterCounts;
  filteredCount: number;
  totalCount: number;
  hasFilters: boolean;
  onReset: () => void;
  searchRef: RefObject<HTMLInputElement | null>;
}

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "Semua status" },
  { value: "Beta", label: "Beta" },
  { value: "Progress", label: "Progress" },
  { value: "Planned", label: "Planned" },
];

export function Toolbar({
  query,
  onQueryChange,
  status,
  onStatusChange,
  active,
  onSelectFilter,
  counts,
  filteredCount,
  totalCount,
  hasFilters,
  onReset,
  searchRef,
}: ToolbarProps) {
  const title =
    active === "all"
      ? "Semua project"
      : active === "saved"
        ? "Project tersimpan"
        : categoryById(active).label;

  const chips: {
    id: CategoryFilter;
    label: string;
    count: number;
    icon: (typeof categories)[number]["icon"];
    activeClass: string;
  }[] = [
    {
      id: "all",
      label: "Semua",
      count: counts.all,
      icon: "grid",
      activeClass: "border-sage bg-sage/30 text-sage-deep",
    },
    ...categories.map((category) => ({
      id: category.id as CategoryFilter,
      label: category.label,
      count: counts[category.id],
      icon: category.icon,
      activeClass: cn(
        accentStyles[category.accent].tile,
        accentStyles[category.accent].text,
        "border-transparent"
      ),
    })),
    {
      id: "saved" as CategoryFilter,
      label: "Tersimpan",
      count: counts.saved,
      icon: "star" as const,
      activeClass: "border-butter bg-butter/30 text-butter-deep",
    },
  ];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2.5">
        <div>
          <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.19em] text-muted">
            <Icon name="layers" className="h-3 w-3" />
            Koleksi project
          </p>
          <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.035em] text-ink sm:text-[25px]">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-[11px] text-muted" aria-live="polite">
            <span className="font-semibold tabular-nums text-ink">
              {filteredCount}
            </span>{" "}
            dari {totalCount} project
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-card px-2 py-1.5 text-[10px] font-medium text-muted transition hover:border-line hover:text-ink active:scale-95"
            >
              <Icon name="close" className="h-3 w-3" strokeWidth={2} />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-card p-2 shadow-soft">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Icon
              name="search"
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Cari nama project..."
              aria-label="Cari project berdasarkan nama atau deskripsi"
              className="h-10 w-full rounded-xl border border-transparent bg-paper pl-9 pr-14 text-[12.5px] text-ink outline-none transition placeholder:text-muted hover:bg-line focus:border-sage focus:bg-card focus:ring-4 focus:ring-sage/30 [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                aria-label="Hapus kata pencarian"
                className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md text-muted transition hover:bg-line hover:text-ink"
              >
                <Icon name="close" className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-line bg-card px-1.5 py-0.5 text-[9px] font-medium text-muted sm:block">
                /
              </kbd>
            )}
          </div>

          <div className="relative sm:w-[160px]">
            <Icon
              name="sliders"
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            />
            <select
              value={status}
              onChange={(event) =>
                onStatusChange(event.target.value as StatusFilter)
              }
              aria-label="Filter berdasarkan status project"
              className="h-10 w-full cursor-pointer appearance-none rounded-xl border border-transparent bg-paper pl-9 pr-8 text-[11.5px] font-medium text-ink outline-none transition hover:bg-line focus:border-sage focus:bg-card focus:ring-4 focus:ring-sage/30"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <Icon
              name="chevron-down"
              className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            />
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1 overflow-x-auto border-t border-line px-0.5 pt-2 no-scrollbar">
          {chips.map((chip) => {
            const isActive = active === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => onSelectFilter(chip.id)}
                aria-pressed={isActive}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[10.5px] font-medium transition active:scale-[0.97]",
                  isActive
                    ? chip.activeClass
                    : "border-transparent text-muted hover:bg-paper hover:text-ink"
                )}
              >
                <Icon
                  name={chip.icon}
                  className="h-3 w-3"
                  strokeWidth={isActive ? 2 : 1.8}
                />
                {chip.label}
                <span
                  className={cn(
                    "rounded px-1 text-[9px] tabular-nums",
                    isActive ? "bg-card/60" : "bg-line text-muted"
                  )}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {query.trim() && (
        <p className="mt-2.5 px-1 text-[10.5px] text-muted">
          Hasil pencarian untuk{" "}
          <span className="font-medium text-ink">“{query.trim()}”</span>
          {filteredCount === 0 ? " — tidak ada yang cocok." : "."}
        </p>
      )}
    </div>
  );
}

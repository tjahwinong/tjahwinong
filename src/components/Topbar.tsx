import { Avatar, Brand } from "./common";
import { Icon } from "./Icon";

interface TopbarProps {
  activeLabel: string;
  totalProjects: number;
  onOpenMenu: () => void;
  onFocusSearch: () => void;
}

export function Topbar({
  activeLabel,
  totalProjects,
  onOpenMenu,
  onFocusSearch,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e7e5dc]/90 bg-[#f7f6f1]/85 backdrop-blur-md">
      <div className="flex h-[58px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-9">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Buka menu navigasi"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-white text-ink transition hover:bg-[#f4f3ed] active:scale-95 lg:hidden"
          >
            <Icon name="menu" className="h-4 w-4" />
          </button>

          <div className="lg:hidden">
            <Brand compact />
          </div>

          <div className="hidden min-w-0 items-center gap-2 lg:flex">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[7px] border border-line bg-white text-[#8b9187]">
              <Icon name="grid" className="h-3 w-3" />
            </span>
            <span className="text-[11.5px] text-muted">Ruang karya</span>
            <Icon
              name="chevron-down"
              className="h-3 w-3 -rotate-90 text-[#b6b2a6]"
              strokeWidth={2}
            />
            <span className="truncate text-[11.5px] font-medium text-ink">
              {activeLabel}
            </span>
            <span className="ml-1 hidden rounded-md border border-[#e7e4da] bg-white px-1.5 py-0.5 text-[9px] font-medium tabular-nums text-[#8b9187] xl:inline">
              {totalProjects} project
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Cari project"
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white text-[#8b9187] transition hover:text-ink sm:hidden"
          >
            <Icon name="search" className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onFocusSearch}
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-line bg-white pl-2.5 pr-1.5 text-[10.5px] text-[#8b9187] transition hover:border-[#d5d1c2] hover:text-ink sm:flex"
          >
            <Icon name="search" className="h-3 w-3" />
            Cari project
            <kbd className="rounded border border-[#e8e5db] bg-[#f7f6f1] px-1 py-0.5 text-[9px] font-medium text-[#9ba095]">
              /
            </kbd>
          </button>

          <span className="hidden items-center gap-1.5 rounded-lg border border-[#dbe7d6] bg-[#eef4ea] px-2 py-1.5 text-[9.5px] font-medium text-[#5b7d62] md:flex">
            <span className="h-1.5 w-1.5 animate-dot rounded-full bg-[#76a37e]" />
            Tersedia untuk kolaborasi
          </span>

          <span className="mx-0.5 hidden h-5 w-px bg-[#e0ddd3] md:block" />

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub Raka"
            className="hidden h-8 w-8 place-items-center rounded-lg text-[#8b9187] transition hover:bg-white hover:text-ink sm:grid"
          >
            <Icon name="github" className="h-4 w-4" />
          </a>

          <Avatar className="h-8 w-8" ringClass="ring-white" />
        </div>
      </div>
    </header>
  );
}

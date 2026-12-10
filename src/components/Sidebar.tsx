import {
  categories,
  categoryById,
  type CategoryFilter,
} from "../data/projects";
import { cn } from "../utils/cn";
import { Avatar, Brand } from "./common";
import { Icon, type IconName } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";

export interface FilterCounts {
  all: number;
  coding: number;
  productivity: number;
  fun: number;
  roadmap: number;
  saved: number;
}

interface SidebarProps {
  active: CategoryFilter;
  onSelect: (filter: CategoryFilter) => void;
  counts: FilterCounts;
  onClose?: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

function CountPill({
  value,
  active,
}: {
  value: number;
  active: boolean;
}) {
  return (
    <span
      className={cn(
        "ml-auto min-w-5 rounded-md px-1.5 py-0.5 text-center text-[10.5px] font-medium tabular-nums transition",
        active
          ? "bg-card text-ink shadow-[0_1px_2px_rgba(32,38,31,0.08)]"
          : "bg-line text-muted group-hover:bg-card"
      )}
    >
      {value}
    </span>
  );
}

function NavItem({
  active,
  label,
  icon,
  count,
  onClick,
  dot,
}: {
  active: boolean;
  label: string;
  icon: IconName;
  count: number;
  onClick: () => void;
  dot?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[12.5px] font-medium transition-colors duration-200",
        active
          ? "bg-sage/30 text-ink"
          : "text-muted hover:bg-paper hover:text-ink"
      )}
    >
      <span
        className={cn(
          "grid h-[26px] w-[26px] place-items-center rounded-lg border transition",
          active
            ? "border-sage bg-card text-sage-deep"
            : "border-transparent bg-transparent text-muted/80 group-hover:text-ink"
        )}
      >
        <Icon name={icon} className="h-[14px] w-[14px]" strokeWidth={1.8} />
      </span>
      <span className="truncate">{label}</span>
      {dot && <span className={cn("h-1 w-1 rounded-full", dot)} />}
      <CountPill value={count} active={active} />
    </button>
  );
}

export function Sidebar({ active, onSelect, counts, onClose, theme, onToggleTheme }: SidebarProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-card px-4 pb-4 pt-5">
      <div className="flex items-center justify-between">
        <Brand />
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup menu"
          className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition hover:bg-line hover:text-ink lg:hidden"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 flex-1 overflow-y-auto no-scrollbar">
        <div className="rounded-2xl border border-line bg-paper p-3.5">
          <div className="flex items-center gap-2.5">
            <Avatar className="h-10 w-10" />
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                Halo, saya
              </p>
              <p className="truncate text-[13px] font-semibold tracking-[-0.01em] text-ink">
                L. Haryanto
              </p>
            </div>
            <span
              className="ml-auto grid h-6 w-6 shrink-0 place-items-center rounded-full border border-sage bg-card text-sage-deep"
              title="Profil terverifikasi"
            >
              <Icon name="check" className="h-3 w-3" strokeWidth={2.2} />
            </span>
          </div>
          <p className="mt-2.5 text-[11px] leading-[1.6] text-muted">
            Front-end learner &amp; pembuat hal-hal kecil yang semoga berguna.
            Saya merapikan semua project belajar di sini.
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-sage bg-card/80 px-2 py-1 text-[9.5px] font-medium text-sage-deep">
            <span className="h-1.5 w-1.5 animate-dot rounded-full bg-sage-deep" />
            Terbuka untuk kolaborasi
          </div>
        </div>

        <p className="mb-2 mt-5 px-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
          Jelajahi
        </p>

        <nav aria-label="Navigasi kategori project" className="space-y-0.5">
          <NavItem
            active={active === "all"}
            label="Semua project"
            icon="layers"
            count={counts.all}
            onClick={() => onSelect("all")}
          />
          {categories.map((category) => (
            <NavItem
              key={category.id}
              active={active === category.id}
              label={categoryById(category.id).navLabel}
              icon={category.icon}
              count={counts[category.id]}
              onClick={() => onSelect(category.id)}
              dot={
                active === category.id
                  ? "bg-sage-deep"
                  : "bg-transparent"
              }
            />
          ))}
          <div className="my-2 h-px bg-line/80" />
          <NavItem
            active={active === "saved"}
            label="Tersimpan"
            icon="star"
            count={counts.saved}
            onClick={() => onSelect("saved")}
          />
        </nav>

        <div className="relative mb-1 mt-5 overflow-hidden rounded-2xl bg-ink p-4 text-ink">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-10 h-24 w-24 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-12 -left-6 h-24 w-24 rounded-full bg-sage-deep/40 blur-2xl"
          />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-ink/55">
              <Icon name="sparkles" className="h-3 w-3" />
              Ide &amp; kolaborasi
            </span>
            <p className="mt-2 text-[13px] font-medium leading-snug tracking-[-0.01em]">
              Punya ide seru? Mari bikin bareng.
            </p>
            <a
              href="mailto:ngobrol@kaderjenengan.xyz?subject=Halo%2C%20mari%20berkolaborasi"
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-ink-soft px-3 py-2 text-[11.5px] font-semibold text-ink transition hover:bg-white active:scale-[0.98]"
            >
              <Icon name="mail" className="h-3.5 w-3.5" />
              Sapa saya
            </a>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line/80 pt-3.5">
        <div className="flex items-center gap-1">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub Raka"
            className="grid h-7 w-7 place-items-center rounded-lg text-muted transition hover:bg-line hover:text-ink"
          >
            <Icon name="github" className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Instagram Raka"
            className="grid h-7 w-7 place-items-center rounded-lg text-muted transition hover:bg-line hover:text-ink"
          >
            <Icon name="instagram" className="h-3.5 w-3.5" />
          </a>
          <a
            href="mailto:ngobrol@kaderjenengan.xyz"
            aria-label="Kirim email ke Raka"
            className="grid h-7 w-7 place-items-center rounded-lg text-muted transition hover:bg-line hover:text-ink"
          >
            <Icon name="mail" className="h-3.5 w-3.5" />
          </a>
          <ThemeToggle
            onClick={onToggleTheme}
            theme={theme}
            className="grid h-7 w-7 place-items-center rounded-lg text-muted transition hover:bg-line hover:text-ink"
          />
        </div>
        <span className="text-[9.5px] tracking-[0.02em] text-muted">
          © 2026 tjahwinong
        </span>
      </div>
    </div>
  );
}

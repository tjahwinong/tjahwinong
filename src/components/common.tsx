import avatarUrl from "../assets/avatar.jpg";
import { statusStyles, type Status } from "../data/projects";
import { cn } from "../utils/cn";
import { Icon } from "./Icon";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-ink text-[#f5f3ea] shadow-[0_2px_6px_rgba(32,38,31,0.18)]">
        <Icon name="sparkles" className="h-[18px] w-[18px]" strokeWidth={1.8} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-semibold tracking-[-0.03em] text-ink">
          tjah<span className="text-[#6d8f72]">winong</span>
          <span className="text-[#b9b3a1]">.</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[8.5px] font-medium uppercase tracking-[0.19em] text-muted/90">
            personal project hub
          </span>
        )}
      </span>
    </div>
  );
}

export function StatusBadge({
  status,
  className,
}: {
  status: Status;
  className?: string;
}) {
  const style = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-[3px] text-[10px] font-medium leading-none tracking-[0.01em]",
        style.className,
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          style.dot,
          status === "Live" && "animate-dot"
        )}
      />
      {status}
    </span>
  );
}

export function Avatar({
  className,
  online = true,
  ringClass = "ring-white",
}: {
  className?: string;
  online?: boolean;
  ringClass?: string;
}) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <img
        src={avatarUrl}
        alt="Foto profil L. Haryanto"
        width={160}
        height={160}
        loading="lazy"
        className={cn(
          "h-full w-full rounded-full object-cover object-top ring-2",
          ringClass
        )}
      />
      {online && (
        <span className="absolute bottom-0 right-0 h-[26%] min-h-2 w-[26%] min-w-2 rounded-full bg-[#6d9f77] ring-2 ring-white" />
      )}
    </span>
  );
}

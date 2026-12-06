import { Icon } from "./Icon";

export function ThemeToggle({
  className,
  onClick,
  theme,
}: {
  className?: string;
  onClick?: () => void;
  theme: "light" | "dark";
}) {
  return (
    <button
      type="button"
      id="theme-toggle"
      aria-label="Toggle dark mode"
      className={className}
      onClick={onClick}
    >
      <Icon
        name={theme === "dark" ? "sun" : "moon"}
        className="h-5 w-5 transition-transform duration-300"
        strokeWidth={1.8}
      />
    </button>
  );
}
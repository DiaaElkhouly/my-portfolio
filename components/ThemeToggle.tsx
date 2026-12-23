"use client";

import { useTheme } from "./ThemeProvider";
import { iconBtn } from "./ui";
import { cn } from "../utils/cn";

/**
 * Light/dark switch. A moon that becomes a sun: the glyph rotates and the
 * fill/stroke swap, both driven by the `data-theme` attribute in CSS so the
 * control can never drift out of sync with the palette.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(iconBtn, "theme-toggle", className)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      aria-pressed={theme === "light"}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="theme-glyph transition-[transform,color] duration-600 ease-stage light:rotate-[145deg] light:text-accent group-hover:text-accent"
      >
        <path
          d="M20.4 14.6A8.6 8.6 0 1 1 9.4 3.6a7 7 0 0 0 11 11Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

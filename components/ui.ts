/**
 * Shared Tailwind class recipes.
 *
 * The old hand-written component classes (.icon-chip, .pill-solid, .txt-link,
 * .seg-btn, ...) lived in globals.css. They are plain Tailwind utilities now,
 * shared through these constants so every surface stays in sync.
 */

export type Tone = "accent" | "cyan" | "data" | "tools" | "neutral";

/** Tone utilities live in globals.css as `@utility tone-*` (hue math). */
export const toneClass: Record<Tone, string> = {
  accent: "tone-accent",
  cyan: "tone-cyan",
  data: "tone-data",
  tools: "tone-tools",
  neutral: "tone-neutral",
};

/** Rounded icon plate — 32px by default, override size with h-/w- utilities. */
export const iconChipBase =
  "inline-flex flex-none items-center justify-center size-8 rounded-[9px] border border-hairline bg-wash text-ink transition-colors duration-300 ease-stage [&>svg]:size-[15px]";

/** Primary CTA — neon fill with a near-black label in both themes. */
export const pillSolid =
  "inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 rounded-full bg-accent text-[var(--on-accent)] text-[15.5px] font-semibold leading-none whitespace-nowrap transition-[background-color,transform,box-shadow] duration-350 ease-stage hover:bg-accent-hi hover:-translate-y-px hover:shadow-[0_10px_30px_-12px] hover:shadow-accent/65";

/** Outline pill — quiet action next to the primary. */
export const pillLine =
  "inline-flex items-center justify-center gap-2 min-h-[42px] px-4.5 rounded-full border border-hairline text-ink text-sm font-medium leading-none whitespace-nowrap bg-transparent transition-colors duration-300 ease-stage hover:border-accent/55 hover:bg-accent/8";

/** Ghost / text action. */
export const txtLink =
  "inline-flex items-center gap-[9px] text-[15.5px] font-medium tracking-[0.01em] text-ink whitespace-nowrap transition-opacity duration-300 ease-stage hover:opacity-70 [&>svg]:transition-transform [&>svg]:duration-350 [&>svg]:ease-stage hover:[&>svg]:translate-x-[2px] hover:[&>svg]:-translate-y-[2px]";

/** Segmented filter button. Active state is driven by `data-active`. */
export const segBtn =
  "inline-flex items-center px-4 py-2 rounded-full border border-transparent text-[13.5px] font-medium text-nav whitespace-nowrap transition-colors duration-300 ease-stage hover:text-ink hover:border-hairline data-[active=true]:bg-accent/12 data-[active=true]:text-accent-hi data-[active=true]:border-accent/45";

/** Small stack tag. */
export const tagClass =
  "inline-flex items-center rounded-full border border-hairline px-2.5 py-[5px] text-xs font-medium tracking-[0.01em] text-muted whitespace-nowrap transition-colors duration-300 hover:border-cyan/40 hover:text-cyan-hi";

/** Circular icon button (theme toggle, compact burger). */
export const iconBtn =
  "inline-flex size-[42px] flex-none items-center justify-center rounded-full border border-hairline bg-wash text-ink transition-colors duration-300 ease-stage hover:border-accent/50 hover:bg-accent/12";

/** Card surface — unfilled panel defined by a hairline. */
export const panel =
  "overflow-hidden rounded-[20px] border border-hairline bg-wash backdrop-blur-[2px]";

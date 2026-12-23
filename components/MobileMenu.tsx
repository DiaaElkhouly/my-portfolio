"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { cn } from "../utils/cn";
import { pillSolid } from "./ui";

export interface MobileMenuLink {
  label: string;
  href: string;
}

/** The site's section links — shared by the hero menu and the site bar menu. */
export const SITE_MENU_LINKS: MobileMenuLink[] = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const CV_HREF = "/Diaa-Elkhouly-CV.pdf";

interface MobileMenuProps {
  id: string;
  open: boolean;
  links: MobileMenuLink[];
  onClose: () => void;
  onNavigate?: (href: string) => void;
  className?: string;
}

/**
 * Shared mobile menu sheet.
 *
 * Both the hero and the global site bar render this same component, so the
 * side menu has one look everywhere on the site: a solid black sheet, the
 * same link rhythm, the same staggered reveal and the same footer actions.
 */
export function MobileMenu({
  id,
  open,
  links,
  onClose,
  onNavigate,
  className,
}: MobileMenuProps) {
  const go = (href: string) => {
    if (onNavigate) onNavigate(href);
    else onClose();
  };

  return (
    <nav
      id={id}
      aria-label="Mobile"
      aria-hidden={!open}
      className={cn(
        "[--m:min(calc(100vw/430),1.34px)]",
        "fixed inset-0 z-40 bg-[#050505] text-[#fafafa] transition-[opacity,visibility] duration-420 ease-stage",
        open ? "visible opacity-100" : "invisible opacity-0",
        className,
      )}
    >
      <div className="flex h-full flex-col pt-[calc(96*var(--m)+env(safe-area-inset-top))] pr-[calc(26*var(--m)+env(safe-area-inset-right))] pb-[calc(30*var(--m)+env(safe-area-inset-bottom))] pl-[calc(26*var(--m)+env(safe-area-inset-left))]">
        <p
          className={cn(
            "m-0 mb-[calc(26*var(--m))] text-[calc(12.5*var(--m))] tracking-[0.28em] text-[#b6b5b5] uppercase transition-[opacity,transform] duration-420 ease-stage",
            open
              ? "translate-y-0 opacity-100 delay-[0.06s]"
              : "translate-y-[calc(12*var(--m))] opacity-0",
          )}
        >
          Menu
        </p>

        <ul className="m-0 flex list-none flex-col gap-[calc(6*var(--m))] p-0">
          {links.map((link, i) => (
            <li
              key={link.href}
              className={cn(
                "transition-[opacity,transform] duration-420 ease-stage",
                open
                  ? "translate-y-0 opacity-100"
                  : "translate-y-[calc(12*var(--m))] opacity-0",
              )}
              style={{
                transitionDelay: open ? `${0.1 + i * 0.06}s` : undefined,
              }}
            >
              <a
                className="flex items-center justify-between border-b border-white/7 py-[calc(14*var(--m))] text-[length:max(calc(31*var(--m)),25px)] leading-[1.1] font-normal tracking-[-0.01em] after:h-[calc(8*var(--m))] after:w-[calc(8*var(--m))] after:min-h-1.5 after:min-w-1.5 after:rotate-45 after:border-t-[1.5px] after:border-r-[1.5px] after:border-[#b6b5b5] after:opacity-80 after:content-['']"
                href={link.href}
                onClick={() => go(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className={cn(
            "mt-auto flex items-center gap-[calc(22*var(--m))] transition-[opacity,transform] duration-420 ease-stage",
            open
              ? "translate-y-0 opacity-100 delay-[0.34s]"
              : "translate-y-[calc(12*var(--m))] opacity-0",
          )}
        >
          <a
            className={cn(
              pillSolid,
              "h-[calc(50*var(--m))] min-h-11.5 px-[calc(28*var(--m))] text-[calc(16.5*var(--m))]",
            )}
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              go("#contact");
            }}
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
          <a
            className="inline-flex min-h-11 items-center gap-[calc(8*var(--m))] text-[calc(16.5*var(--m))] leading-none font-medium tracking-normal text-[#fafafa] whitespace-nowrap transition-colors duration-300 ease-stage hover:text-accent"
            href={CV_HREF}
            download="Diaa-Elkhouly-CV.pdf"
            onClick={() => onClose()}
          >
            <Download
              className="size-[calc(17*var(--m))] flex-none text-accent"
              size={17}
              strokeWidth={1.9}
              aria-hidden="true"
            />
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}

/** Two-bar menu glyph, shared by the hero and the site bar. */
export function MenuToggleIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-[14px] w-[18px]">
      <i
        className={cn(
          "absolute top-0 left-0 block h-[1.6px] w-full rounded-full bg-current transition-transform duration-300",
          open && "translate-y-[6.2px] rotate-45",
        )}
      />
      <i
        className={cn(
          "absolute bottom-0 left-0 block h-[1.6px] w-full rounded-full bg-current transition-transform duration-300",
          open && "-translate-y-[6.2px] -rotate-45",
        )}
      />
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { cn } from "../utils/cn";
import {
  MobileMenu,
  MenuToggleIcon,
  SITE_MENU_LINKS as menuLinks,
} from "./MobileMenu";

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_112712_da9d53df-6d27-4b12-bdf6-aa9dc2622bdf.mp4";

/* Stack strip: canvas coordinates on the 1487 × 1058 stage (u = one unit) */
const stripItems = [
  {
    className:
      "left-[calc(-0.5*var(--u))] top-[calc(994.7*var(--u))] [&>svg]:h-[calc(31*var(--u))] [&>svg]:w-[calc(30.5*var(--u))] [&_.word]:left-[calc(37*var(--u))] [&_.word]:top-[calc(5.6*var(--u))] [&_.word]:text-[calc(18.1*var(--u))]",
    Mark: MarkFrame,
    word: "Next.js",
  },
  {
    className:
      "left-[calc(206.5*var(--u))] top-[calc(995.7*var(--u))] text-[hsl(var(--accent)/0.85)] [&>svg]:h-[calc(30*var(--u))] [&>svg]:w-[calc(24.5*var(--u))] [&>svg]:text-[hsl(var(--accent)/0.85)] [&_svg_path]:fill-[hsl(var(--accent)/0.85)] [&_svg_path]:stroke-[hsl(var(--accent)/0.85)] portrait:[&>svg]:text-[#8b8a8a] portrait:[&_svg_path]:fill-[#8b8a8a] portrait:[&_svg_path]:stroke-[#8b8a8a] [&_.word]:left-[calc(31*var(--u))] [&_.word]:top-[calc(7.3*var(--u))] [&_.word]:text-[calc(18.5*var(--u))]",
    Mark: MarkYin,
    word: "React",
  },
  {
    className:
      "left-[calc(416.5*var(--u))] top-[calc(996.7*var(--u))] [&>svg]:h-[calc(28*var(--u))] [&>svg]:w-[calc(28.5*var(--u))] [&_.word]:left-[calc(35*var(--u))] [&_.word]:top-[calc(7.3*var(--u))] [&_.word]:text-[calc(16.15*var(--u))]",
    Mark: MarkSwirl,
    word: "TypeScript",
  },
  {
    className:
      "left-[calc(620.5*var(--u))] top-[calc(998.7*var(--u))] [&>svg]:h-[calc(25.5*var(--u))] [&>svg]:w-[calc(28.5*var(--u))] [&_.word]:left-[calc(37*var(--u))] [&_.word]:top-[calc(8.3*var(--u))] [&_.word]:text-[calc(15.3*var(--u))]",
    Mark: MarkWave,
    word: "Tailwind",
  },
];

const stripItemBase =
  "absolute block [&>svg]:absolute [&>svg]:block [&>svg]:text-[#8b8a8a] [&_.word]:absolute [&_.word]:font-[IpsumMark,var(--font-sans),sans-serif] [&_.word]:font-bold [&_.word]:leading-none [&_.word]:tracking-[-0.01em] [&_.word]:whitespace-nowrap " +
  "portrait:relative portrait:left-auto portrait:top-auto portrait:flex portrait:h-auto portrait:items-center portrait:gap-[calc(7*var(--m))] portrait:h-auto portrait:whitespace-nowrap portrait:[&>svg]:static portrait:[&>svg]:h-[calc(20*var(--m))] portrait:[&>svg]:w-auto portrait:[&>svg]:shrink-0 portrait:[&>svg]:text-[#8b8a8a] portrait:[&_.word]:static portrait:[&_.word]:text-[calc(14*var(--m))] portrait:[&_.word]:text-[#8b8a8a]";

const pillBase =
  "inline-flex items-center justify-center rounded-full bg-accent font-semibold leading-none text-[#050505] whitespace-nowrap transition-[background-color,transform,box-shadow] duration-350 ease-stage hover:bg-accent-hi hover:shadow-[0_calc(10*var(--u))_calc(34*var(--u))_calc(-16*var(--u))_hsl(var(--accent)/0.7)]";

/**
 * Hero — full-bleed video stage.
 *
 * Everything is laid out on the 1487 × 1058 reference canvas: the section
 * defines `--u` (canvas unit), `--h` (blended unit for type and gaps) on
 * desktop, and `--m` (phone unit) under `portrait:` — the utilities below
 * size themselves in multiples of those units so the stage scales as one piece.
 */
export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth / window.innerHeight > 1.1) setMenuOpen(false);
    };

    // Lock page scrolling while the mobile menu is open.
    // `overflow: hidden` on both <html> and <body> is the relic that also
    // stops iOS Safari from rubber-banding the page behind the overlay.
    const scrollY = window.scrollY;
    const html = document.documentElement;
    const { overflow: htmlOverflow } = html.style;
    const {
      overflow: bodyOverflow,
      position: bodyPosition,
      top: bodyTop,
      width: bodyWidth,
    } = document.body.style;

    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    // Position-fix trick: keeps the current scroll offset visible without jump.
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);

      html.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
      document.body.style.position = bodyPosition;
      document.body.style.top = bodyTop;
      document.body.style.width = bodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  return (
    <section
      className={cn(
        // Canvas units + stage box
        "[--u:calc(100vh/1058)] [--uw:calc(100vw/1487)] [--h:clamp(var(--u),calc(var(--u)*0.65+var(--uw)*0.35),calc(var(--u)*1.16))] supports-[height:100dvh]:[--u:calc(100dvh/1058)]",
        "relative isolate h-dvh min-h-svh overflow-hidden bg-[#050505] font-sans text-[#fafafa] antialiased [text-rendering:geometricPrecision] [&_a]:text-inherit [&_a]:no-underline",
        // Portrait: flow layout, phone unit
        "portrait:[--m:min(calc(100vw/430),1.34px)] portrait:[--u:var(--m)] portrait:[--h:var(--m)] portrait:flex portrait:flex-col portrait:pt-[calc(18*var(--m)+env(safe-area-inset-top))] portrait:pr-[calc(20*var(--m)+env(safe-area-inset-right))] portrait:pb-[calc(22*var(--m)+env(safe-area-inset-bottom))] portrait:pl-[calc(20*var(--m)+env(safe-area-inset-left))]",
        // Tablet band
        "tablet:[--m:min(calc(100vw/860),calc(100vh/760),1.25px)]",
      )}
      aria-label="Intro"
    >
      {/* Full-bleed background plate */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <video
          className="pointer-events-none absolute left-1/2 top-[var(--u)] h-[calc(1054*var(--u))] w-[calc(1492*var(--u))] -translate-x-[calc(50%+0.5*var(--u))] object-cover portrait:left-0 portrait:top-0 portrait:size-full portrait:translate-x-0 portrait:object-[43%_center] tablet:object-[44%_center]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        {/* Side + bottom fades into the void */}
        <div
          className={cn(
            "absolute inset-0",
            "bg-[linear-gradient(to_bottom,rgba(5,5,5,0)_78.8%,rgba(5,5,5,0.23)_79.6%,rgba(5,5,5,0.45)_81.4%,rgba(5,5,5,0.75)_83.3%,rgba(5,5,5,0.84)_85.2%,rgba(5,5,5,0.888)_88%,rgba(5,5,5,0.905)_91%,rgba(5,5,5,0.96)_95%,#050505_100%),linear-gradient(to_right,#050505_calc(50%-746*var(--u)),transparent_calc(50%-676*var(--u)),transparent_calc(50%+676*var(--u)),#050505_calc(50%+746*var(--u)))]",
            "portrait:bg-[linear-gradient(to_right,rgba(5,5,5,0.86)_0%,rgba(5,5,5,0.66)_42%,rgba(5,5,5,0.2)_78%,rgba(5,5,5,0.1)_100%),linear-gradient(to_bottom,rgba(5,5,5,0.72)_0%,rgba(5,5,5,0.34)_24%,rgba(5,5,5,0.34)_56%,rgba(5,5,5,0.8)_82%,rgba(5,5,5,0.97)_94%,#050505_100%)]",
            "tablet:bg-[linear-gradient(to_right,rgba(5,5,5,0.84)_0%,rgba(5,5,5,0.6)_42%,rgba(5,5,5,0.16)_78%,rgba(5,5,5,0.06)_100%),linear-gradient(to_bottom,rgba(5,5,5,0.66)_0%,rgba(5,5,5,0.28)_24%,rgba(5,5,5,0.3)_56%,rgba(5,5,5,0.78)_82%,rgba(5,5,5,0.96)_94%,#050505_100%)]",
          )}
        />

        {/* Light theme: a soft dark scrim under the copy so it stays legible */}
        <div
          className={cn(
            "absolute inset-0 hidden",
            "light:block light:bg-[linear-gradient(to_right,rgba(5,5,5,0.78)_0%,rgba(5,5,5,0.6)_32%,rgba(5,5,5,0.22)_52%,rgba(5,5,5,0)_66%)]",
            "portrait:bg-[linear-gradient(to_top,rgba(5,5,5,0.9)_0%,rgba(5,5,5,0.74)_34%,rgba(5,5,5,0.3)_58%,rgba(5,5,5,0)_76%)]",
          )}
        />
      </div>

      {/* Top bar */}
      <header className="portrait:relative portrait:z-[6] portrait:flex portrait:items-center portrait:justify-between">
        <a
          className="absolute left-[calc(75*var(--u))] top-[calc(27*var(--u))] z-[3] h-[calc(48.5*var(--u))] w-[calc(31.5*var(--u))] motion-safe:animate-hero-rise portrait:static portrait:h-[calc(37*var(--m))] portrait:w-[calc(24*var(--m))]"
          href="#about"
          aria-label="Diaa Elkhouly — scroll to about"
        >
          <BrandMark />
        </a>

        <nav
          className="absolute left-1/2 top-[calc(51*var(--u))] z-[3] flex -translate-x-1/2 -translate-y-1/2 items-center gap-[calc(24.5*var(--u))] text-[calc(19*var(--u))] leading-none font-normal text-[#b6b5b5] whitespace-nowrap motion-safe:animate-hero-rise-nav portrait:hidden"
          aria-label="Primary"
        >
          {menuLinks.map((link) => (
            <a
              key={link.href}
              className="transition-colors duration-300 ease-stage hover:text-[#fafafa]"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className={cn(
            pillBase,
            "absolute top-[calc(27*var(--u))] right-[calc(75.4*var(--u))] z-[3] h-[calc(49*var(--u))] w-[calc(175*var(--u))] gap-[calc(11*var(--u))] text-[calc(20.6*var(--u))] hover:-translate-y-[var(--u)] motion-safe:animate-hero-rise",
            "before:absolute before:top-1/2 before:left-[calc(14*var(--u))] before:-mt-[calc(2.75*var(--u))] before:size-[calc(5.5*var(--u))] before:rounded-full before:bg-[#050505] before:opacity-85 before:content-['']",
            "portrait:hidden",
          )}
          href="#contact"
        >
          <span className="translate-y-[var(--u)]">Let&apos;s Talk</span>
        </a>

        <button
          className={cn(
            "absolute z-[6] hidden cursor-pointer border-0 bg-transparent p-0 text-[#fafafa] [-webkit-tap-highlight-color:transparent]",
            "portrait:static portrait:ml-auto portrait:flex portrait:size-[calc(48*var(--m))] portrait:min-h-11 portrait:min-w-11 portrait:items-center portrait:justify-center portrait:rounded-full portrait:border portrait:border-white/14 portrait:bg-white/6 portrait:backdrop-blur-[14px]",
            "light:portrait:border-white/20 light:portrait:bg-white/8",
          )}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="hero-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <MenuToggleIcon open={menuOpen} />
        </button>
      </header>

      {/* Mobile overlay menu — the same shared sheet as the site bar */}
      <MobileMenu
        id="hero-menu"
        open={menuOpen}
        links={menuLinks}
        onClose={() => setMenuOpen(false)}
        className="portrait:block hidden z-[5]"
      />

      {/* Headline column — spans the full stage height and breathes:
          intro sits in the upper third, subcopy in the middle, CTAs lower. */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-[2] flex flex-col items-start pt-[calc(218*var(--u))] pr-[calc(75*var(--u))] pb-[calc(118*var(--u))] pl-[calc(75.5*var(--u))] [&>*]:pointer-events-auto",
          "portrait:pointer-events-auto portrait:static portrait:mt-auto portrait:z-[2] portrait:flex portrait:w-full portrait:flex-col portrait:items-start portrait:p-0",
        )}
      >
        <h1
          style={
            {
              // Headline font: height-driven but never into the light column,
              // stepped down the 6.7u ladder (71.6u / 64.9u / 58.2u).
              "--hl-step": "calc(6.7 * var(--u))",
              "--hl-max":
                "max(min(calc(71.6 * var(--h)), calc((50vw - 676 * var(--u) - 95.5 * var(--u)) / 9.55)), calc(56.6 * var(--u)))",
              "--hl-font":
                "calc(var(--hl-step) * round(down, var(--hl-max) / var(--hl-step), 1))",
            } as React.CSSProperties
          }
          className={cn(
            "m-0 [font-size:var(--hl-font)] leading-none font-medium tracking-[-0.025em] whitespace-nowrap text-[#fafafa] motion-safe:animate-hero-rise motion-safe:[animation-duration:0.9s] motion-safe:[animation-delay:0.06s]",
            "portrait:static portrait:text-[max(calc(10.5vw),36px)] portrait:leading-none portrait:font-medium portrait:tracking-[-0.02em] portrait:whitespace-normal portrait:text-balance",
          )}
        >
          <span
            className={cn(
              "block font-extrabold leading-[0.98] tracking-[-0.035em] text-accent md:text-6xl not-md:text-5xl not-md:-mt-40",
              "[text-shadow:0_0_calc(30*var(--u))_hsl(var(--accent)/0.6),0_0_calc(72*var(--u))_hsl(var(--accent)/0.34)]",
              "light:text-accent-hi",
              "portrait:font-extrabold portrait:leading-[0.95] portrait:tracking-[-0.04em]",
              "portrait:[text-shadow:0_0_calc(20*var(--m))_hsl(var(--accent)/0.55),0_0_calc(44*var(--m))_hsl(var(--accent)/0.3)]",
            )}
          >
            Diaa Elkhouly
          </span>
          <span
            className={cn(
              "mt-[calc(18*var(--h))] block text-[0.5em] leading-[1.3] font-medium tracking-[0.03em] text-[#a7a6a6]",
              "portrait:mt-[calc(14*var(--m))] portrait:block portrait:text-[max(0.52em,calc(19*var(--m)))] portrait:leading-[1.3] portrait:tracking-[0.01em] portrait:text-[#b6b5b5]",
            )}
          >
            Full-Stack Developer
          </span>
        </h1>

        {/* Availability — first beat of the middle band */}
        <p
          className={cn(
            "m-0 mt-[calc(96*var(--u))] flex items-center gap-[calc(10*var(--h))] text-[calc(15*var(--h))] leading-[1.4] font-medium tracking-[0.04em] whitespace-nowrap text-cyan-hi",
            "light:text-accent-hi",
            "portrait:order-3 portrait:mt-[calc(20*var(--m))] portrait:gap-[calc(9*var(--m))] portrait:text-[max(calc(12.5*var(--m)),12px)] portrait:tracking-[0.05em]",
          )}
        >
          <i
            className="inline-block size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_0_4px_hsl(var(--accent)/0.12)]"
            aria-hidden="true"
          />
          Available for work
        </p>

        {/* Subcopy — capped to a readable measure, never crowding the portal */}
        <p
          className={cn(
            "m-0 mt-[calc(26*var(--h))] max-w-[46ch] text-[calc(20*var(--h))] leading-[calc(31*var(--h))] font-normal tracking-[0.005em] [word-spacing:calc(2*var(--h))] text-[#a7a6a6] text-pretty motion-safe:animate-hero-rise motion-safe:[animation-duration:0.9s] motion-safe:[animation-delay:0.14s]",
            "portrait:order-2 portrait:mt-[calc(18*var(--m))] portrait:max-w-[34ch] portrait:text-[calc(16*var(--m))] portrait:leading-[1.6] portrait:tracking-[0.002em] portrait:[word-spacing:normal]",
          )}
        >
          I design and build fast, responsive web applications with React,
          Next.js, and TypeScript.
        </p>

        {/* Actions — pushed to the bottom band so the stage has a base */}
        <div className="mt-auto flex flex-wrap items-center gap-x-[calc(40*var(--h))] gap-y-[calc(14*var(--h))] pt-[calc(28*var(--u))] portrait:order-4 portrait:mt-[calc(26*var(--m))] portrait:flex portrait:flex-wrap portrait:items-center portrait:gap-x-[calc(22*var(--m))] portrait:gap-y-[calc(12*var(--m))] portrait:pt-0">
          <a
            className={cn(
              pillBase,
              "group/cta h-[calc(50*var(--h))] min-w-[calc(175*var(--h))] flex-none gap-[calc(8*var(--h))] px-[calc(18*var(--h))] text-[calc(20.6*var(--h))] hover:-translate-y-[var(--u)] motion-safe:animate-hero-rise motion-safe:[animation-duration:0.9s] motion-safe:[animation-delay:0.22s]",
              "portrait:h-[calc(50*var(--m))] portrait:min-h-[48px] portrait:min-w-0 portrait:px-[calc(28*var(--m))] portrait:text-[calc(16.5*var(--m))]",
            )}
            href="#projects"
          >
            <span className="translate-y-[var(--u)] portrait:translate-y-0">
              View Projects
            </span>
            <ArrowUpRight
              className="size-[calc(19*var(--h))] transition-transform duration-400 ease-stage group-hover/cta:translate-x-[calc(2*var(--u))] group-hover/cta:-translate-y-[calc(2*var(--u))]"
              size={19}
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
          <a
            className={cn(
              "inline-flex items-center gap-[calc(8*var(--h))] text-[calc(20.6*var(--h))] leading-none font-medium tracking-[calc(0.06*var(--h))] whitespace-nowrap text-[#fafafa] transition-colors duration-300 ease-stage hover:text-accent motion-safe:animate-hero-rise motion-safe:[animation-duration:0.9s] motion-safe:[animation-delay:0.22s]",
              "light:hover:text-accent-hi",
              "portrait:min-h-11 portrait:text-[calc(16.5*var(--m))] portrait:tracking-normal",
            )}
            href="/Diaa-Elkhouly-CV.pdf"
            download="Diaa-Elkhouly-CV.pdf"
          >
            <Download
              className="size-[calc(19*var(--h))] flex-none text-accent portrait:size-[calc(17*var(--m))]"
              size={19}
              strokeWidth={1.9}
              aria-hidden="true"
            />
            Download CV
          </a>
        </div>
      </div>

      {/* Bottom stack strip */}
      <div
        className={cn(
          "absolute left-1/2 z-[3] h-[calc(40*var(--u))] w-[calc(741*var(--u))] -translate-x-[calc(50%-20*var(--u))] text-[#8b8a8a]",
          "portrait:static portrait:left-auto portrait:mt-[calc(30*var(--m))] portrait:flex portrait:h-auto portrait:w-full portrait:flex-wrap portrait:items-center portrait:gap-[calc(12*var(--m))_calc(18*var(--m))] portrait:border-t portrait:border-white/10 portrait:pt-[calc(18*var(--m))] portrait:translate-x-0 portrait:z-auto",
          "tablet:flex-nowrap tablet:justify-between tablet:gap-[calc(12*var(--m))]",
        )}
        aria-label="Core stack"
      >
        {stripItems.map(({ className, Mark, word }) => (
          <div
            key={word}
            className={cn(
              stripItemBase,
              className,
              "motion-safe:animate-hero-fade",
            )}
          >
            <Mark />
            <span className="word">{word}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Marks ───────────────────────── */

function BrandMark() {
  return (
    <svg
      className="block size-full"
      viewBox="0 0 31.5 48.5"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="bg1"
          x1="8"
          y1="0"
          x2="34.1"
          y2="28.9"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#9e9e9e" />
          <stop offset="0.28" stopColor="#a6a6a6" />
          <stop offset="0.34" stopColor="#a3a3a3" />
          <stop offset="0.40" stopColor="#3a3a3a" />
          <stop offset="0.55" stopColor="#414141" />
          <stop offset="0.60" stopColor="#7a7a7a" />
          <stop offset="0.68" stopColor="#8e8e8e" />
          <stop offset="0.80" stopColor="#a9a9a9" />
          <stop offset="0.95" stopColor="#c4c4c4" />
          <stop offset="1" stopColor="#cccccc" />
        </linearGradient>
      </defs>
      <path
        d="M21.5 0 L21.5 19.5 L31.5 19.5 L31.5 29 L10 48.5 L10 28.5 L0.5 28.5 L0.5 18.5 Z"
        fill="url(#bg1)"
      />
      <rect x="0.5" y="18.5" width="9" height="10" fill="#fdfdfd" />
      <rect x="22" y="19.5" width="9.5" height="9.5" fill="#fdfdfd" />
    </svg>
  );
}

function MarkFrame() {
  return (
    <svg
      viewBox="0 0 30 31"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.55"
        y="1.55"
        width="26.9"
        height="26.9"
        rx="5.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M15 7.2v10.4l6.6 3.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="15.5" r="2.1" fill="currentColor" />
    </svg>
  );
}

function MarkYin() {
  return (
    <svg
      viewBox="0 0 25 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="22"
        height="27"
        rx="11"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M12.5 1.6a13.5 13.5 0 0 1 0 26.8Z"
        fill="currentColor"
        opacity="0.42"
      />
      <circle cx="18.6" cy="10.2" r="3" fill="currentColor" />
    </svg>
  );
}

function MarkSwirl() {
  return (
    <svg
      viewBox="0 0 28 28"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="14"
        cy="14"
        r="12.35"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.1"
      />
      <path
        d="M8.4 9.1c2.6-1.9 6.1-1.9 8.7 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M19.6 18.9c-2.6 1.9-6.1 1.9-8.7 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MarkWave() {
  return (
    <svg
      viewBox="0 0 28 25.5"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0.8 11.9C0.8 6.3 5.3 1.8 10.9 1.8c4.3 0 6.1 1.7 13.5 1.7h2.8v8.8H0.8V11.9Z"
        fill="currentColor"
      />
      <path
        d="M1.6 15.6h24.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.05"
        strokeLinecap="round"
      />
      <path
        d="M3.6 19.9h21.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.05"
        strokeLinecap="round"
      />
      <path
        d="M6.6 24.1h15.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.05"
        strokeLinecap="round"
      />
    </svg>
  );
}

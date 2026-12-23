"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { StageMark } from "./StageMark";
import { ThemeToggle } from "./ThemeToggle";
import { ArrowUpRight, Download } from "lucide-react";
import { cn } from "../utils/cn";
import { iconBtn, pillLine, pillSolid } from "./ui";
import { MobileMenu, MenuToggleIcon, SITE_MENU_LINKS } from "./MobileMenu";

const CV_HREF = "/Diaa-Elkhouly-CV.pdf";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

/* The hero stage owns the first viewport, so the global bar only appears once
   the user has scrolled past it. */
export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  /* Body position-fixed resets scrollY to 0 while the sheet is open; keep the
     bar (and its close button) visible by ignoring scroll updates meanwhile. */
  const menuOpenRef = useRef(false);
  useEffect(() => {
    menuOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  /* While the mobile sheet is open the page must not scroll behind it.
     Same lock as the hero menu (body position-fixed covers iOS Safari). */
  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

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
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      html.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
      document.body.style.position = bodyPosition;
      document.body.style.top = bodyTop;
      document.body.style.width = bodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (menuOpenRef.current) return;
      setScrolled(window.scrollY > 20);
      setVisible(window.scrollY > window.innerHeight * 0.6);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -90 }}
        animate={{ y: visible ? 0 : -90 }}
        transition={{ duration: 0.6, ease }}
        aria-hidden={!visible}
        data-scrolled={scrolled}
        className="site-bar fixed inset-x-0 top-0 z-50 border-b border-transparent bg-bar transition-[background-color,border-color,backdrop-filter] duration-400 ease-stage backdrop-blur-[18px] backdrop-saturate-[1.1]"
      >
        <div className="shell flex h-[76px] items-center justify-between gap-6">
          {/* Brand mark — same geometry as the hero */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3"
            aria-label="Back to top"
          >
            <StageMark
              gradientId="mark-nav"
              className="h-[26px] w-auto md:h-[30px]"
            />
            <span className="block text-[15px] font-medium tracking-tight text-ink">
              Diaa Elkhouly
            </span>
          </a>

          {/* Desktop links */}
          <div
            className="hidden items-center gap-[clamp(18px,2.4vw,34px)] text-[14.5px] text-nav lg:flex"
            role="navigation"
            aria-label="Sections"
          >
            {navLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  data-active={active}
                  className={cn(
                    "relative py-1.5 transition-colors duration-300 ease-stage",
                    "after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-400 after:ease-stage",
                    active &&
                      "text-ink motion-safe:text-accent after:scale-x-100 after:bg-accent light:text-[hsl(var(--accent-ink))]",
                  )}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              className={cn(
                pillSolid,
                "hidden min-h-0 h-[42px] gap-2 px-5 text-sm lg:inline-flex",
              )}
            >
              Let&apos;s Talk
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={CV_HREF}
              download="Diaa-Elkhouly-CV.pdf"
              className={cn(pillLine, "hidden lg:inline-flex")}
            >
              <Download
                size={14}
                strokeWidth={1.9}
                aria-hidden="true"
                className="text-accent"
              />
              CV
            </a>
            <ThemeToggle className={cn(mobileOpen && "hidden")} />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                iconBtn,
                "lg:hidden transition-[background-color,border-color,color]",
                mobileOpen &&
                  "border-white/14 bg-white/6 text-[#fafafa] backdrop-blur-[14px] hover:border-white/20 hover:bg-white/10",
              )}
              data-compact="true"
              aria-expanded={mobileOpen}
              aria-controls="nav-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <MenuToggleIcon open={mobileOpen} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu — the same shared sheet the hero renders */}
      <MobileMenu
        id="nav-menu"
        open={mobileOpen}
        links={SITE_MENU_LINKS}
        onClose={() => setMobileOpen(false)}
        onNavigate={scrollTo}
        className="lg:hidden"
      />
    </>
  );
}

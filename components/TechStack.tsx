"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Atom,
  Triangle,
  Braces,
  FileCode2,
  Wind,
  Globe,
  Paintbrush,
  Hexagon,
  Flame,
  Share2,
  Network,
  Database,
  Layers3,
  Leaf,
  Table2,
  Cloud,
  GitBranch,
  RefreshCw,
  TerminalSquare,
  PenTool,
  LayoutTemplate,
  Server,
  Boxes,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { iconChipBase, segBtn } from "./ui";
import { cn } from "../utils/cn";

type Category = "all" | "frontend" | "backend" | "database" | "tools";
type TechCategory = Exclude<Category, "all">;

interface Tech {
  name: string;
  category: TechCategory;
  note: string;
  icon: LucideIcon;
  color: string;
}

const iconPalette: Record<string, { color: string; borderColor: string; backgroundColor: string }> = {
  "Next.js": { color: "#fafafa", borderColor: "rgba(250,250,250,.45)", backgroundColor: "rgba(250,250,250,.08)" },
  React: { color: "#67e8f9", borderColor: "rgba(103,232,249,.45)", backgroundColor: "rgba(103,232,249,.12)" },
  TypeScript: { color: "#60a5fa", borderColor: "rgba(96,165,250,.45)", backgroundColor: "rgba(96,165,250,.12)" },
  JavaScript: { color: "#facc15", borderColor: "rgba(250,204,21,.45)", backgroundColor: "rgba(250,204,21,.12)" },
  "Tailwind CSS": { color: "#22d3ee", borderColor: "rgba(34,211,238,.45)", backgroundColor: "rgba(34,211,238,.12)" },
  HTML5: { color: "#fb923c", borderColor: "rgba(251,146,60,.45)", backgroundColor: "rgba(251,146,60,.12)" },
  CSS3: { color: "#60a5fa", borderColor: "rgba(96,165,250,.45)", backgroundColor: "rgba(96,165,250,.12)" },
  "Node.js": { color: "#86efac", borderColor: "rgba(134,239,172,.45)", backgroundColor: "rgba(134,239,172,.12)" },
  Laravel: { color: "#fb7185", borderColor: "rgba(251,113,133,.45)", backgroundColor: "rgba(251,113,133,.12)" },
  GraphQL: { color: "#f472b6", borderColor: "rgba(244,114,182,.45)", backgroundColor: "rgba(244,114,182,.12)" },
  "REST APIs": { color: "#5eead4", borderColor: "rgba(94,234,212,.45)", backgroundColor: "rgba(94,234,212,.12)" },
  PostgreSQL: { color: "#93c5fd", borderColor: "rgba(147,197,253,.45)", backgroundColor: "rgba(147,197,253,.12)" },
  Prisma: { color: "#c4b5fd", borderColor: "rgba(196,181,253,.45)", backgroundColor: "rgba(196,181,253,.12)" },
  MongoDB: { color: "#4ade80", borderColor: "rgba(74,222,128,.45)", backgroundColor: "rgba(74,222,128,.12)" },
  MySQL: { color: "#fdba74", borderColor: "rgba(253,186,116,.45)", backgroundColor: "rgba(253,186,116,.12)" },
  AWS: { color: "#ff9900", borderColor: "rgba(255,153,0,.45)", backgroundColor: "rgba(255,153,0,.12)" },
  Git: { color: "#f05133", borderColor: "rgba(240,81,51,.45)", backgroundColor: "rgba(240,81,51,.12)" },
  "CI/CD": { color: "#2dd4bf", borderColor: "rgba(45,212,191,.45)", backgroundColor: "rgba(45,212,191,.12)" },
  Linux: { color: "#facc15", borderColor: "rgba(250,204,21,.45)", backgroundColor: "rgba(250,204,21,.12)" },
  Figma: { color: "#a855f7", borderColor: "rgba(168,85,247,.45)", backgroundColor: "rgba(168,85,247,.12)" },
};

const technologies: Tech[] = [
  { name: "Next.js", category: "frontend", note: "App Router", icon: Triangle, color: "tech-next" },
  { name: "React", category: "frontend", note: "UI", icon: Atom, color: "tech-react" },
  { name: "TypeScript", category: "frontend", note: "Typed JS", icon: Braces, color: "tech-typescript" },
  { name: "JavaScript", category: "frontend", note: "ES2023", icon: FileCode2, color: "tech-javascript" },
  { name: "Tailwind CSS", category: "frontend", note: "Styling", icon: Wind, color: "tech-tailwind" },
  { name: "HTML5", category: "frontend", note: "Structure", icon: Globe, color: "tech-html" },
  { name: "CSS3", category: "frontend", note: "Layout", icon: Paintbrush, color: "tech-css" },
  { name: "Node.js", category: "backend", note: "Runtime", icon: Hexagon, color: "tech-node" },
  { name: "Laravel", category: "backend", note: "PHP", icon: Flame, color: "tech-laravel" },
  { name: "GraphQL", category: "backend", note: "Query API", icon: Share2, color: "tech-graphql" },
  { name: "REST APIs", category: "backend", note: "HTTP", icon: Network, color: "tech-rest" },
  { name: "PostgreSQL", category: "database", note: "Relational", icon: Database, color: "tech-postgresql" },
  { name: "Prisma", category: "database", note: "ORM", icon: Layers3, color: "tech-prisma" },
  { name: "MongoDB", category: "database", note: "Document", icon: Leaf, color: "tech-mongodb" },
  { name: "MySQL", category: "database", note: "Relational", icon: Table2, color: "tech-mysql" },
  { name: "AWS", category: "tools", note: "Cloud", icon: Cloud, color: "tech-aws" },
  { name: "Git", category: "tools", note: "Versioning", icon: GitBranch, color: "tech-git" },
  { name: "CI/CD", category: "tools", note: "Delivery", icon: RefreshCw, color: "tech-cicd" },
  { name: "Linux", category: "tools", note: "Server", icon: TerminalSquare, color: "tech-linux" },
  { name: "Figma", category: "tools", note: "Design", icon: PenTool, color: "tech-figma" },
];

const categories: { key: Category; label: string; icon: LucideIcon }[] = [
  { key: "all", label: "All", icon: Boxes },
  { key: "frontend", label: "Frontend", icon: LayoutTemplate },
  { key: "backend", label: "Backend", icon: Server },
  { key: "database", label: "Databases", icon: Database },
  { key: "tools", label: "Tools & DevOps", icon: Wrench },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? technologies
      : technologies.filter((t) => t.category === activeCategory);

  return (
    <section id="tech" className="relative py-section">
      <div className="shell">
        <SectionHeading
          index="02"
          label="Tech Stack"
          title="Tools & technologies"
          description="The stack I reach for when building products end to end."
          icon={Boxes}
          tone="cyan"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="scrollbar-hide -mx-2 mb-12 flex flex-nowrap gap-1 overflow-x-auto px-2 pb-1 sm:px-0"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              aria-pressed={activeCategory === cat.key}
              data-active={activeCategory === cat.key}
              className={cn(segBtn, "shrink-0 gap-2")}
            >
              <cat.icon size={14} strokeWidth={1.7} aria-hidden="true" />
              {cat.label}
            </button>
          ))}
        </motion.div>

        <motion.ul
          layout
          className="grid grid-cols-2 gap-px overflow-hidden bg-hairline lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tech, i) => (
              <motion.li
                key={tech.name}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, delay: i * 0.015, ease }}
                className="group flex items-center gap-3.5 bg-stage px-5 py-5 transition-colors duration-300 hover:bg-stage-soft"
              >
                <span
                  className={cn(
                    iconChipBase,
                    "opacity-80 transition-opacity duration-300 group-hover:opacity-100",
                  )}
                  style={iconPalette[tech.name]}
                >
                  <tech.icon size={16} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-[15.5px] font-medium tracking-[-0.01em] text-ink">
                    {tech.name}
                  </span>
                  <span className="text-[11px] tracking-[0.1em] uppercase text-strip">
                    {tech.note}
                  </span>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

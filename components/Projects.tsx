"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderKanban, MonitorPlay, Plus } from "lucide-react";
import { GithubMark } from "./BrandIcons";
import { SectionHeading } from "./SectionHeading";
import { projects, allTechFilters } from "../data/portfolio";
import type { Project } from "../data/portfolio";
import { segBtn, tagClass, toneClass, txtLink, type Tone } from "./ui";
import { cn } from "../utils/cn";

const ease = [0.22, 1, 0.36, 1] as const;

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const architecture: [string, string, Tone][] = [
    ["Frontend", project.architecture.frontend, "accent"],
    ["Backend", project.architecture.backend, "cyan"],
    ["Database", project.architecture.database, "data"],
    ["Infrastructure", project.architecture.infrastructure, "tools"],
  ];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay: Math.min(index, 3) * 0.05, ease }}
      className="group border-t border-hairline"
    >
      <div className="grid gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-12">
        {/* Index + title */}
        <div className="md:col-span-5">
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-cyan">{project.category.join(" · ")}</span>
          </p>
          <h3 className="text-[clamp(24px,2.6vw,34px)] leading-[1.12] font-normal tracking-[-0.015em] text-ink">
            {project.title}
          </h3>
          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.6] text-muted">
            {project.tagline}
          </p>
        </div>

        {/* Fact ledger */}
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-start md:col-span-4">
          {project.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="eyebrow mb-1.5">{stat.label}</dt>
              <dd className="text-[15px] font-medium text-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Actions */}
        <div className="flex flex-wrap items-start gap-x-7 gap-y-4 md:col-span-3 md:justify-end">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(txtLink, "text-accent")}
            >
              <MonitorPlay size={15} strokeWidth={1.8} aria-hidden="true" />
              Live site
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(txtLink, "text-muted")}
          >
            <GithubMark size={15} />
            Source
          </a>
        </div>
      </div>

      {/* Stack */}
      <div className="flex flex-wrap items-center gap-2 pb-10">
        {project.techStack.map((tech) => (
          <span key={tech} className={tagClass}>
            {tech}
          </span>
        ))}
      </div>

      {/* Case study toggle */}
      <div className="pb-10">
        <button
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className={cn(txtLink, "text-cyan-hi")}
        >
          <Plus
            size={15}
            strokeWidth={2}
            aria-hidden="true"
            className={`transition-transform duration-500 ${expanded ? "rotate-45" : ""}`}
            style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
          />
          {expanded ? "Close case study" : "Open case study"}
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="overflow-hidden"
            >
              <div className="space-y-12 pt-10">
                {/* Problem / solution */}
                <div className="grid gap-8 md:grid-cols-2 md:gap-12">
                  <div className="border-t border-hairline pt-5">
                    <p className="eyebrow mb-3">Problem</p>
                    <p className="text-[15px] leading-[1.65] text-muted">
                      {project.problem}
                    </p>
                  </div>
                  <div className="border-t border-hairline pt-5">
                    <p className="eyebrow mb-3">Solution</p>
                    <p className="text-[15px] leading-[1.65] text-muted">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture */}
                <div>
                  <p className="eyebrow mb-5">Architecture</p>
                  <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    {architecture.map(([label, value, tone]) => (
                      <div
                        key={label}
                        className="border-t border-hairline pt-4"
                      >
                        <p className="mb-2 flex items-center gap-2 text-[13.5px] font-medium text-ink">
                          <span
                            aria-hidden
                            className={cn("size-1.5 rounded-full border-0", toneClass[tone])}
                          />
                          {label}
                        </p>
                        <p className="text-[13.5px] leading-[1.6] text-muted">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features + challenges */}
                <div className="grid gap-10 md:grid-cols-2">
                  <div>
                    <p className="eyebrow mb-5">Key features</p>
                    <ul className="space-y-3">
                      {project.keyFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-[14px] leading-[1.55] text-muted"
                        >
                          <span
                            aria-hidden
                            className="mt-[9px] h-px w-4 shrink-0 bg-strip"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow mb-5">Challenges</p>
                    <div className="space-y-6">
                      {project.challenges.map((item) => (
                        <div key={item.challenge}>
                          <p className="mb-2 text-[14px] font-medium text-ink">
                            {item.challenge}
                          </p>
                          <p className="text-[13.5px] leading-[1.6] text-muted">
                            {item.solution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section id="projects" className="relative py-section">
      <div className="shell">
        <SectionHeading
          index="03"
          label="Projects"
          title="Case studies"
          description="Deep dives into real-world projects — from architecture decisions to production challenges."
          icon={FolderKanban}
          tone="accent"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="scrollbar-hide -mx-2 mb-12 flex items-center gap-1 overflow-x-auto pb-1"
        >
          {allTechFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              data-active={activeFilter === filter}
              className={segBtn}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <div>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <ProjectRow key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
          <div className="border-t border-hairline" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mt-14 flex justify-start"
        >
          <a
            href="https://github.com/DiaaElkhouly"
            target="_blank"
            rel="noreferrer"
            className={txtLink}
          >
            Browse all GitHub projects
            <span aria-hidden>↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

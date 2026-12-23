"use client";

import { motion } from "framer-motion";
import { Briefcase, CircleCheck, Milestone } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { experiences } from "../data/portfolio";
import { iconChipBase, tagClass } from "./ui";
import { cn } from "../utils/cn";

const ease = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  return (
    <section id="experience" className="relative py-section">
      <div className="shell">
        <SectionHeading
          index="04"
          label="Experience"
          title="Freelance experience"
          description="Selected websites and web applications built and published independently."
          icon={Milestone}
          tone="tools"
        />

        <div>
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.06, ease }}
              className="grid gap-8 border-t border-hairline py-10 md:grid-cols-12 md:gap-10 md:py-14"
            >
              <div className="md:col-span-4">
                <span className={cn(iconChipBase, "tone-accent mb-5")}>
                  <Briefcase size={16} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <p className="eyebrow mb-4">
                  {String(i + 1).padStart(2, "0")} · {exp.period}
                </p>
                <h3 className="text-[clamp(24px,2.6vw,34px)] leading-[1.12] font-normal tracking-[-0.015em] text-ink">
                  {exp.role}
                </h3>
                <p className="mt-2 text-[15px] text-nav">
                  {exp.company}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="max-w-[58ch] text-[15.5px] leading-[1.65] text-muted">
                  {exp.description}
                </p>

                <ul className="mt-8 space-y-4">
                  {exp.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.6] text-muted"
                    >
                      <CircleCheck
                        size={16}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="mt-[3px] shrink-0 text-accent"
                      />
                      {achievement}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className={tagClass}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-hairline" />
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Sparkles, Layers, Shield, Terminal, User } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { TerminalCard } from "./TerminalCard";
import { iconChipBase, toneClass, txtLink, type Tone } from "./ui";
import { cn } from "../utils/cn";

const highlights = [
  {
    title: "Thoughtful Interfaces",
    description:
      "I build clear, responsive interfaces that make products and their core workflows easy to understand.",
    icon: Sparkles,
    tone: "accent" as Tone,
  },
  {
    title: "Product-Focused",
    description:
      "From e-commerce storefronts to business tools, I focus on the needs of the people using the product.",
    icon: Layers,
    tone: "cyan" as Tone,
  },
  {
    title: "Reliable Delivery",
    description:
      "I take projects from implementation through deployment, with attention to responsive layouts and maintainable code.",
    icon: Shield,
    tone: "data" as Tone,
  },
  {
    title: "Modern Web Stack",
    description:
      "I build web experiences with React, Next.js, JavaScript, and TypeScript.",
    icon: Terminal,
    tone: "tools" as Tone,
  },
];

const facts = [
  { value: "React / Next.js", label: "Core stack" },
  { value: "Freelance", label: "Work style" },
  { value: "Egypt", label: "Based in" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  return (
    <section id="about" className="relative py-section">
      <div className="shell">
        <SectionHeading
          index="01"
          label="About"
          title="Engineering with purpose"
          description="I don't just write code — I solve problems, architect systems, and build products that scale."
          icon={User}
          tone="accent"
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: statement + facts */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease }}
              className="text-[clamp(20px,2.1vw,27px)] leading-[1.45] font-normal tracking-[-0.01em] text-ink"
            >
              Freelance full-stack developer building web applications and
              digital experiences — from architecture through deployment.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.08, ease }}
              className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.65] text-muted"
            >
              I work across the whole product: role-based business systems,
              Arabic storefronts, and brand sites — with interfaces that stay
              clear and responsive on every screen.
            </motion.p>

            <motion.dl
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.16 }}
              className="mt-12 grid grid-cols-3 gap-4"
            >
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-t border-hairline pt-4"
                >
                  <dt className="eyebrow mb-2">{fact.label}</dt>
                  <dd className="text-[clamp(15px,1.4vw,18px)] font-medium text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </motion.dl>

            <a
              href="#contact"
              className={cn(
                txtLink,
                "group/neon relative mt-10 inline-flex",
                "after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-accent after:origin-left after:scale-x-0 after:transition-transform after:duration-450 after:ease-stage hover:after:scale-x-100",
              )}
            >
              Start a conversation
              <span aria-hidden>↗</span>
            </a>
          </div>

          {/* Right: terminal + principles */}
          <div className="space-y-12 lg:col-span-7">
            <TerminalCard title="~/about.ts">
              <div className="font-mono text-[0.85rem] leading-[1.6] space-y-2">
                <p>
                  <span className="code-keyword">const</span>{" "}
                  <span className="code-variable">developer</span>{" "}
                  <span className="code-punctuation">=</span> {"{"}
                </p>
                <p className="pl-5">
                  <span className="code-property">name</span>
                  <span className="code-punctuation">:</span>{" "}
                  <span className="code-string">
                    &quot;Diaa Elkhouly&quot;
                  </span>
                  <span className="code-punctuation">,</span>
                </p>
                <p className="pl-5">
                  <span className="code-property">role</span>
                  <span className="code-punctuation">:</span>{" "}
                  <span className="code-string">
                    &quot;Full-Stack Web Developer&quot;
                  </span>
                  <span className="code-punctuation">,</span>
                </p>
                <p className="pl-5">
                  <span className="code-property">focus</span>
                  <span className="code-punctuation">:</span>{" "}
                  <span className="code-string">
                    &quot;Web applications and digital experiences&quot;
                  </span>
                  <span className="code-punctuation">,</span>
                </p>
                <p className="pl-5">
                  <span className="code-property">stack</span>
                  <span className="code-punctuation">:</span>{" "}
                  <span className="code-string">
                    &quot;React, Next.js, TypeScript, Prisma&quot;
                  </span>
                </p>
                <p>
                  <span className="code-punctuation">{"}"}</span>
                </p>
              </div>
            </TerminalCard>

            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease }}
                  className="border-t border-hairline pt-5"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className={cn(iconChipBase, toneClass[item.tone])}>
                      <item.icon size={16} strokeWidth={1.7} />
                    </span>
                    <h3 className="text-base font-medium text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[14.5px] leading-[1.6] text-muted">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

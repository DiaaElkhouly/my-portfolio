"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface TerminalCardProps {
  children: ReactNode;
  title?: string;
  className?: string;
  delay?: number;
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The one "surface" the site allows: an unfilled panel defined by a
 * hairline rule and a quiet mono header — no card fill, no accent dots.
 */
export function TerminalCard({
  children,
  title,
  className = "",
  delay = 0,
}: TerminalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={`overflow-hidden rounded-[20px] border border-hairline bg-wash backdrop-blur-[2px] ${className}`}
    >
      {title && (
        <div className="flex items-center justify-between border-b border-hairline px-6 py-3.5">
          <span className="eyebrow">{title}</span>
          <span aria-hidden className="flex items-center gap-1.5">
            <i className="size-1 rounded-full bg-strip opacity-60" />
            <i className="size-1 rounded-full bg-strip opacity-60" />
            <i className="size-1 rounded-full bg-nav" />
          </span>
        </div>
      )}
      <div className="p-6 md:p-7">{children}</div>
    </motion.div>
  );
}

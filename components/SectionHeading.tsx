import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";
import { iconChipBase, toneClass, type Tone } from "./ui";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  index?: string;
  icon?: LucideIcon;
  tone?: Tone;
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial section opener: a hairline rule, a tinted icon plate with the
 * section index, a large light-weight title and a right-aligned description.
 */
export function SectionHeading({
  label,
  title,
  description,
  index,
  icon: Icon,
  tone = "accent",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease }}
      className="relative grid grid-cols-1 gap-[18px] border-t border-hairline pt-[30px] mb-[clamp(40px,5vw,72px)] min-[900px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] min-[900px]:items-end min-[900px]:gap-12 before:content-[''] before:absolute before:-top-px before:left-0 before:h-0.5 before:w-11 before:bg-accent"
    >
      <div className="flex items-start gap-5">
        {Icon && (
          <span
            className={cn(
              iconChipBase,
              toneClass[tone],
              "mt-0.5 size-11 rounded-[13px] [&>svg]:size-[19px]",
            )}
          >
            <Icon size={19} strokeWidth={1.6} />
          </span>
        )}
        <div>
          <p className="eyebrow mb-4 flex items-center gap-3">
            {index && <span className="text-accent">{index}</span>}
            <span>{label}</span>
          </p>
          <h2 className="m-0 text-[clamp(34px,4.4vw,60px)] leading-[1.06] font-normal tracking-[-0.015em] text-ink text-balance">
            {title}
          </h2>
        </div>
      </div>
      {description && (
        <p className="m-0 max-w-[46ch] text-[clamp(15px,1.2vw,17px)] leading-[1.55] text-muted min-[900px]:justify-self-end min-[900px]:text-right">
          {description}
        </p>
      )}
    </motion.div>
  );
}

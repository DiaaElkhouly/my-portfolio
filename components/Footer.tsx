import { StageMark } from "./StageMark";

const stack = ["Next.js", "React", "TypeScript", "Tailwind CSS"];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative">
      <div className="shell pb-10">
        <div className="hairline" />
        <div className="flex flex-col gap-8 pt-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <StageMark gradientId="mark-footer" className="h-6 w-auto" />
              <span className="text-[15px] font-medium tracking-tight text-ink">
                Diaa Elkhouly
              </span>
              <span className="text-accent text-[11px] tracking-[0.22em] uppercase">
                Available
              </span>
            </div>
            <p className="mt-4 max-w-[36ch] text-[14px] leading-[1.6] text-muted">
              Full-stack web developer building web applications and digital
              experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {stack.map((item) => (
              <span
                key={item}
                className="text-[13px] tracking-[0.02em] text-strip"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[13px] text-strip">
            <a
              href="https://github.com/DiaaElkhouly"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/diaa-elkhouly-42abb4339/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <span>© {currentYear}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

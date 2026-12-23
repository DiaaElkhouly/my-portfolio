"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CircleCheck,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { GithubMark, LinkedinMark, WhatsAppMark } from "./BrandIcons";
import { SectionHeading } from "./SectionHeading";
import { iconChipBase, pillLine, pillSolid, toneClass, type Tone } from "./ui";
import { cn } from "../utils/cn";

const ease = [0.22, 1, 0.36, 1] as const;

const quickLinks: {
  label: string;
  url: string;
  Icon: typeof GithubMark;
  tone: Tone;
}[] = [
  {
    label: "GitHub",
    url: "https://github.com/DiaaElkhouly",
    Icon: GithubMark,
    tone: "neutral",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/diaa-elkhouly-42abb4339/",
    Icon: LinkedinMark,
    tone: "cyan",
  },
  {
    label: "WhatsApp",
    url: "https://wa.me/201201449924",
    Icon: WhatsAppMark,
    tone: "accent",
  },
];

const details: {
  label: string;
  value: string;
  Icon: typeof Mail;
  tone: Tone;
  href?: string;
}[] = [
  {
    label: "Email",
    value: "diaaelkhouly8@gmail.com",
    Icon: Mail,
    tone: "accent",
    href: "mailto:diaaelkhouly8@gmail.com",
  },
  { label: "Location", value: "Egypt", Icon: MapPin, tone: "cyan" },
  {
    label: "Availability",
    value: "Open to full-time & consulting",
    Icon: Clock,
    tone: "data",
  },
];

const fieldClass =
  "w-full border-0 border-b border-hairline bg-transparent px-0 py-3.5 text-[15px] text-ink placeholder:text-strip transition-colors duration-300 focus:border-accent focus:outline-none";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-section">
      <div className="shell">
        <SectionHeading
          index="05"
          label="Contact"
          title="Let's build something great"
          description="Have a project in mind or want to discuss architecture? I'm always open to interesting conversations."
          icon={MessageCircle}
          tone="accent"
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Details + social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="lg:col-span-5"
          >
            <dl className="space-y-0">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 border-t border-hairline py-5"
                >
                  <span className={cn(iconChipBase, toneClass[item.tone])}>
                    <item.Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="eyebrow">{item.label}</span>
                    <span className="truncate text-[15px] text-ink">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="transition-opacity hover:opacity-70"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </span>
                  </span>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(pillLine, "gap-2.5")}
                >
                  <span className={cn(toneClass[link.tone], "border-0 bg-transparent")}>
                    <link.Icon size={15} />
                  </span>
                  {link.label}
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="lg:col-span-7"
          >
            <div className="rounded-[20px] border border-hairline bg-wash p-6 md:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[320px] flex-col items-start justify-center"
                >
                  <span
                    className={cn(
                      iconChipBase,
                      "tone-accent mb-5 size-11 rounded-[13px] [&>svg]:size-5",
                    )}
                  >
                    <CircleCheck size={20} strokeWidth={1.7} />
                  </span>
                  <p className="eyebrow mb-4">Sent</p>
                  <h3 className="text-[clamp(24px,2.4vw,32px)] font-normal tracking-[-0.015em] text-ink">
                    Message sent.
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-[15px] leading-[1.6] text-muted">
                    Thanks for reaching out. I&apos;ll get back to you within 24
                    hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <p className="eyebrow">Project enquiry</p>
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="eyebrow mb-1 block"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={fieldClass}
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="eyebrow mb-1 block"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className={fieldClass}
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="eyebrow mb-1 block"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className={`${fieldClass} resize-none`}
                      placeholder="Tell me about your project, timeline, and goals..."
                    />
                  </div>
                  <button type="submit" className={pillSolid}>
                    <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

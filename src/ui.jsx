import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { SALES_EMAIL } from "./data";

export const spring = { type: "spring", visualDuration: 0.45, bounce: 0.18 };
export const col = (id) => `var(--color-${id})`;
export const tint = (id, pct = 14) => `color-mix(in oklch, ${col(id)} ${pct}%, transparent)`;
export const deep = (id) => `color-mix(in oklch, ${col(id)} 72%, var(--color-foreground))`;
export const grad = (id) => `linear-gradient(140deg, ${col(id)}, color-mix(in oklch, ${col(id)} 50%, var(--color-release)))`;
export const tel = (p) => "tel:" + p.replace(/[^+\d]/g, "");
export const mail = (subject) => `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}`;
export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ ...spring, delay }}>
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, c = "release", light }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
      style={light ? { background: "oklch(1 0 none / 0.14)", color: "var(--color-on-ink)" } : { background: tint(c), color: deep(c) }}>
      <Sparkles className="size-3.5" /> {children}
    </p>
  );
}

export function SectionHead({ eyebrow, c, title, text, center, light, children }) {
  return (
    <Reveal className={"flex flex-col gap-6 " + (center ? "items-center text-center" : "@5xl:flex-row @5xl:items-end @5xl:justify-between")}>
      <div className={center ? "flex max-w-3xl flex-col items-center" : "max-w-2xl"}>
        <Eyebrow c={c} light={light}>{eyebrow}</Eyebrow>
        <h2 className={"display-tight mt-4 font-display text-3xl font-semibold @md:text-4xl @3xl:text-5xl " + (light ? "text-on-ink" : "")}>{title}</h2>
        {text && <p className={"mt-4 text-lg " + (light ? "text-on-ink-muted" : "text-neutral-7")}>{text}</p>}
      </div>
      {children}
    </Reveal>
  );
}

export function PillButton({ href, onClick, children, variant = "grad" }) {
  const base = "press inline-flex items-center gap-3 rounded-full py-2 pl-5 pr-2 font-semibold ";
  const cls =
    variant === "white" ? base + "bg-surface text-foreground shadow-soft hover:-translate-y-0.5"
    : variant === "glass" ? base + "glass text-on-ink hover:bg-on-ink/20"
    : base + "grad-cta text-on-ink shadow-soft";
  const dot = variant === "white" ? "grad-cta text-on-ink" : "bg-on-ink/25";
  const inner = (<>{children}<span className={"grid size-8 place-items-center rounded-full " + dot}><ArrowUpRight className="size-4" /></span></>);
  return onClick ? <button onClick={onClick} className={cls}>{inner}</button> : <a href={href} className={cls}>{inner}</a>;
}

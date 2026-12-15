import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { STAGES, STARTS, SALES_EMAIL } from "./data";

const PATH =
  "M320 160 C 380 62, 560 46, 584 160 C 560 274, 380 258, 320 160 C 260 62, 80 46, 56 160 C 80 274, 260 258, 320 160 Z";
const spring = { type: "spring", visualDuration: 0.4, bounce: 0.2 };
const col = (id) => `var(--color-${id})`;

export default function StackLoop() {
  const pathRef = useRef(null);
  const [pts, setPts] = useState({});
  const [picked, setPicked] = useState(["plan", "build", "secure"]);
  const [start, setStart] = useState("new");

  useLayoutEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    const next = {};
    STAGES.forEach((s) => {
      const pt = p.getPointAtLength(len * s.at);
      const cx = s.at < 0.5 ? 452 : 188;
      const dx = pt.x - cx, dy = pt.y - 160;
      const d = Math.hypot(dx, dy) || 1;
      next[s.id] = { x: pt.x, y: pt.y, lx: pt.x + (dx / d) * 34, ly: pt.y + (dy / d) * 30 };
    });
    setPts(next);
  }, []);

  const toggle = (id) => setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const tools = useMemo(() => {
    const out = [];
    STAGES.filter((s) => picked.includes(s.id)).forEach((s) =>
      s.tools.forEach((t) => !out.find((o) => o.t === t) && out.push({ t, c: s.id }))
    );
    return out;
  }, [picked]);
  const services = STARTS.find((s) => s.id === start).services;

  const mailto = useMemo(() => {
    const stages = STAGES.filter((s) => picked.includes(s.id)).map((s) => s.label).join(", ");
    const body = `Hi Preflex team,\n\nWe'd like a quote for this stack.\n\nStages: ${stages || "-"}\nTools: ${tools.map((x) => x.t).join(", ") || "-"}\nStarting point: ${STARTS.find((s) => s.id === start).label}\nServices: ${services.join(", ")}\n\nTeam size:\nTimeline:\n\nThanks,`;
    return `mailto:${SALES_EMAIL}?subject=${encodeURIComponent("Quote request: DevSecOps stack")}&body=${encodeURIComponent(body)}`;
  }, [picked, tools, start, services]);

  return (
    <div className="grid items-stretch gap-8 @5xl:grid-cols-[1.4fr_1fr]">
      <div className="relative flex flex-col justify-center rounded-3xl bg-surface p-4 shadow-soft @3xl:p-8">
        <div className="flex items-center justify-between gap-4 px-2">
          <p className="flex items-center gap-2 text-sm font-medium text-neutral-7"><Sparkles className="size-4 text-release" /> Tap the stages you need</p>
          <p className="text-sm tnum text-neutral-7"><span className="font-semibold text-foreground">{picked.length}</span> / {STAGES.length}</p>
        </div>
        <svg viewBox="-56 28 752 264" className="mt-2 w-full select-none overflow-visible" role="group" aria-label="DevSecOps lifecycle">
          <defs>
            <linearGradient id="loopGrad" x1="0" x2="1">
              <stop offset="0" stopColor={col("code")} />
              <stop offset="0.25" stopColor={col("plan")} />
              <stop offset="0.5" stopColor={col("release")} />
              <stop offset="0.75" stopColor={col("secure")} />
              <stop offset="1" stopColor={col("operate")} />
            </linearGradient>
            <radialGradient id="pulse">
              <stop offset="0" stopColor={col("release")} stopOpacity="1" />
              <stop offset="1" stopColor={col("release")} stopOpacity="0" />
            </radialGradient>
          </defs>
          <path ref={pathRef} d={PATH} fill="none" stroke="url(#loopGrad)" strokeWidth="26" strokeOpacity="0.14" />
          <path d={PATH} fill="none" stroke="url(#loopGrad)" strokeWidth="4" strokeLinecap="round" />
          <circle r="16" fill="url(#pulse)">
            <animateMotion dur="7s" repeatCount="indefinite" path={PATH} keyPoints="0.5;1;0;0.5" keyTimes="0;0.5;0.5;1" calcMode="linear" />
          </circle>
          <circle r="4" fill="white">
            <animateMotion dur="7s" repeatCount="indefinite" path={PATH} keyPoints="0.5;1;0;0.5" keyTimes="0;0.5;0.5;1" calcMode="linear" />
          </circle>
          <text x="188" y="170" textAnchor="middle" className="fill-plan font-display" fontSize="30" fontWeight="700" letterSpacing="2">DEV</text>
          <text x="452" y="170" textAnchor="middle" className="fill-secure font-display" fontSize="30" fontWeight="700" letterSpacing="2">OPS</text>
          <text x="320" y="124" textAnchor="middle" className="fill-release font-display" fontSize="14" fontWeight="700" letterSpacing="4">SEC</text>

          {STAGES.map((s) => {
            const p = pts[s.id];
            if (!p) return null;
            const on = picked.includes(s.id);
            return (
              <g key={s.id} role="checkbox" aria-checked={on} aria-label={s.label} tabIndex={0}
                onClick={() => toggle(s.id)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(s.id))}
                className="cursor-pointer outline-none">
                <circle cx={p.x} cy={p.y} r="28" fill="transparent" />
                {on && (
                  <motion.circle cx={p.x} cy={p.y} fill={col(s.id)} initial={{ r: 12, opacity: 0.5 }} animate={{ r: 26, opacity: 0 }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }} />
                )}
                <motion.circle cx={p.x} cy={p.y} initial={false}
                  animate={{ r: on ? 14 : 10, fill: on ? col(s.id) : "var(--color-surface)" }}
                  whileHover={{ r: on ? 16 : 12 }} transition={spring}
                  stroke={col(s.id)} strokeWidth="3" />
                {on && (
                  <motion.path d={`M${p.x - 5.5} ${p.y} l3.8 3.8 l7 -7.5`} fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25 }} />
                )}
                <text x={p.lx} y={p.ly + 5}
                  textAnchor={Math.abs(p.lx - p.x) < 8 ? "middle" : p.lx > p.x ? "start" : "end"}
                  fontSize="19" fontWeight="700"
                  style={{ fill: on ? col(s.id) : "var(--color-neutral-7)" }}>
                  {s.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="rounded-3xl bg-surface p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-xl font-semibold">Your stack</p>
          <div className="flex rounded-full bg-neutral-1 p-1 text-sm" role="radiogroup" aria-label="Starting point">
            {STARTS.map((s) => (
              <button key={s.id} role="radio" aria-checked={start === s.id} onClick={() => setStart(s.id)}
                className={"press relative rounded-full px-3 py-1 font-medium " + (start === s.id ? "text-on-ink" : "text-neutral-7 hover:text-foreground")}>
                {start === s.id && <motion.span layoutId="startPill" transition={spring} className="grad-cta absolute inset-0 rounded-full" />}
                <span className="relative">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex min-h-24 flex-wrap content-start gap-2">
          <AnimatePresence mode="popLayout">
            {tools.length === 0 && (
              <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-neutral-7">
                Pick a stage on the loop to see the tools we'd license and set up.
              </motion.p>
            )}
            {tools.map(({ t, c }, i) => (
              <motion.span key={t} layout
                initial={{ opacity: 0, y: 12, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { ...spring, delay: i * 0.04 } }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold"
                style={{ background: `color-mix(in oklch, ${col(c)} 14%, transparent)`, color: `color-mix(in oklch, ${col(c)} 75%, var(--color-foreground))` }}>
                <span className="size-2 rounded-full" style={{ background: col(c) }} /> {t}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <ul className="mt-6 grid gap-2 border-t border-neutral-2 pt-5 text-sm">
          {services.map((s, i) => (
            <motion.li key={start + s} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0, transition: { delay: i * 0.05 } }} className="flex items-center gap-3 font-medium">
              <span className="grid size-6 place-items-center rounded-full bg-build/15"><Check className="size-3.5 text-build" strokeWidth={3} /></span> {s}
            </motion.li>
          ))}
        </ul>

        <a href={tools.length ? mailto : undefined} aria-disabled={tools.length === 0}
          className={"press mt-6 flex items-center justify-center gap-2 rounded-full px-5 py-3.5 font-semibold text-on-ink " + (tools.length ? "grad-cta shadow-soft" : "pointer-events-none bg-neutral-3")}>
          Get a quote for this stack <ArrowUpRight className="size-4" />
        </a>
      </div>
    </div>
  );
}

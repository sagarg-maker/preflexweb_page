import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight, ArrowUpRight, Award, BookOpen, Building2, Check, ChevronDown, Factory, HelpCircle, History, Menu, Newspaper, Phone, X,
  LayoutDashboard, Users, Code, GitBranch, Rocket, FlaskConical, ShieldCheck, Lock, Headphones, Gauge,
} from "lucide-react";
import logo from "./assets/L1.webp";
import { VENDORS, SOLUTIONS, POSTS, PHONE_1 } from "./data";
import { spring, col, tint, deep, grad, mail, go, tel } from "./ui";

export const ICONS = { kanban: LayoutDashboard, users: Users, code: Code, branch: GitBranch, rocket: Rocket, flask: FlaskConical, shield: ShieldCheck, lock: Lock, headset: Headphones, gauge: Gauge };

const MENUS = [
  { id: "company", label: "Company" },
  { id: "products", label: "Products" },
  { id: "services", label: "Services" },
  { id: "solutions", label: "Solutions Hub" },
  { id: "resources", label: "Resources" },
];
const COMPANY = [
  { id: "about", t: "About Preflex", d: "India's leading software reseller and IT solutions provider.", icon: Building2, c: "plan" },
  { id: "story", t: "Our Story", d: "From 2014 partnerships to 12 years of mastery.", icon: History, c: "release" },
  { id: "why", t: "Why Preflex", d: "The Preflex 3Ps and our approach.", icon: Award, c: "operate" },
  { id: "industries", t: "Industries", d: "BFSI, healthcare, aerospace and more.", icon: Factory, c: "build" },
];
const RESOURCES = [
  { id: "insights", t: "Blogs & insights", d: "Guides, events and field notes.", icon: Newspaper, c: "secure" },
  { id: "cases", t: "Case studies", d: "Real migrations and rollouts.", icon: BookOpen, c: "code" },
  { id: "faq", t: "FAQs", d: "Licensing, setup and pricing.", icon: HelpCircle, c: "plan" },
];

function MenuLink({ item, onGo }) {
  const Icon = item.icon;
  return (
    <button onClick={() => onGo(item.id)} className="press group flex w-full items-start gap-3 rounded-2xl p-3 text-left hover:bg-neutral-1">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl text-on-ink transition-transform duration-300 group-hover:scale-110" style={{ background: grad(item.c) }}><Icon className="size-5" /></span>
      <span>
        <span className="block font-semibold">{item.t}</span>
        <span className="block text-sm text-neutral-7">{item.d}</span>
      </span>
    </button>
  );
}

function CompanyPanel({ onGo }) {
  return (
    <div className="grid gap-4 p-4 @5xl:grid-cols-[1.6fr_1fr]">
      <div className="grid gap-1 @3xl:grid-cols-2">{COMPANY.map((i) => <MenuLink key={i.id} item={i} onGo={onGo} />)}</div>
      <div className="relative overflow-hidden rounded-2xl p-6 text-on-ink" style={{ background: grad("plan") }}>
        <div className="blob absolute -right-10 -top-10 size-40 rounded-full bg-on-ink/25" />
        <p className="relative text-sm font-semibold text-on-ink/80">Established 2014</p>
        <p className="relative mt-2 font-display text-2xl font-semibold">500+ clients. 10+ years of expertise.</p>
        <button onClick={() => onGo("about")} className="press relative mt-4 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-foreground">Meet Preflex <ArrowRight className="size-4" /></button>
      </div>
    </div>
  );
}

function ProductsPanel({ onPick }) {
  const [hv, setHv] = useState(VENDORS[0].id);
  const v = VENDORS.find((x) => x.id === hv);
  return (
    <div className="grid @5xl:grid-cols-[15rem_1fr]">
      <div className="flex flex-col gap-0.5 border-r border-neutral-2 bg-neutral-1 p-3">
        {VENDORS.map((x) => (
          <button key={x.id} onMouseEnter={() => setHv(x.id)} onFocus={() => setHv(x.id)} onClick={() => onPick(x.id, "products")}
            className="press relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-left font-semibold">
            {hv === x.id && <motion.span layoutId="prodHover" transition={spring} className="absolute inset-0 rounded-xl bg-surface shadow-soft" />}
            <span className="relative size-2.5 rounded-full" style={{ background: col(x.c) }} />
            <span className="relative" style={hv === x.id ? { color: deep(x.c) } : undefined}>{x.name}</span>
          </button>
        ))}
      </div>
      <div className="p-5">
        <AnimatePresence mode="wait">
          <motion.div key={v.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.18 }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-xl font-semibold">{v.name}</p>
                <p className="text-sm font-medium" style={{ color: deep(v.c) }}>{v.badge}</p>
              </div>
              <button onClick={() => onPick(v.id, "products")} className="press inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-on-ink" style={{ background: col(v.c) }}>
                Explore {v.name} <ArrowRight className="size-4" />
              </button>
            </div>
            <div className="mt-4 grid gap-3 @3xl:grid-cols-2">
              {v.groups.slice(0, 6).map((g) => (
                <button key={g.t} onClick={() => onPick(v.id, "products")} className="press lift rounded-2xl border border-neutral-2 bg-surface p-4 text-left">
                  <p className="font-semibold">{g.t}</p>
                  <p className="mt-0.5 line-clamp-1 text-sm text-neutral-7">{g.d}</p>
                  <p className="mt-2 flex flex-wrap gap-1.5">
                    {g.apps.slice(0, 5).map((a) => <span key={a} className="rounded-full px-2 py-0.5 text-xs font-semibold" style={{ background: tint(v.c, 12), color: deep(v.c) }}>{a}</span>)}
                    {g.apps.length > 5 && <span className="rounded-full bg-neutral-1 px-2 py-0.5 text-xs font-semibold text-neutral-7">+{g.apps.length - 5} more</span>}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ServicesPanel({ onPick }) {
  const list = VENDORS.filter((v) => v.id !== "other");
  const [hv, setHv] = useState(list[0].id);
  const v = list.find((x) => x.id === hv);
  return (
    <div className="grid @5xl:grid-cols-[16rem_1fr]">
      <div className="flex flex-col gap-0.5 border-r border-neutral-2 p-3">
        {list.map((x) => (
          <button key={x.id} onMouseEnter={() => setHv(x.id)} onFocus={() => setHv(x.id)} onClick={() => onPick(x.id, "services")}
            className="press relative flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left font-semibold">
            {hv === x.id && <motion.span layoutId="svcHover" transition={spring} className="absolute inset-0 rounded-xl" style={{ background: tint(x.c, 12) }} />}
            <span className="relative" style={hv === x.id ? { color: deep(x.c) } : undefined}>{x.name} Services</span>
            <ArrowRight className="relative size-4 opacity-60" />
          </button>
        ))}
      </div>
      <div className="relative overflow-hidden p-5">
        <div className="blob absolute -right-20 -top-20 size-60 rounded-full opacity-25" style={{ background: col(v.c) }} />
        <AnimatePresence mode="wait">
          <motion.div key={v.id} className="relative" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.18 }}>
            <p className="text-sm font-semibold" style={{ color: deep(v.c) }}>{v.badge}</p>
            <p className="mt-1 font-display text-xl font-semibold">{v.name} Services</p>
            <ul className="mt-4 grid gap-2 @3xl:grid-cols-2">
              {v.services.map(([t, d], i) => (
                <motion.li key={t} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.03 } }}>
                  <button onClick={() => onPick(v.id, "services")} className="press flex w-full gap-3 rounded-xl p-2 text-left hover:bg-neutral-1">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full" style={{ background: tint(v.c, 18) }}><Check className="size-3" strokeWidth={3} style={{ color: col(v.c) }} /></span>
                    <span><span className="block font-semibold">{t}</span><span className="block text-sm text-neutral-7">{d}</span></span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SolutionsPanel({ onGo }) {
  return (
    <div className="grid gap-1 p-4 @3xl:grid-cols-2 @5xl:grid-cols-3">
      {SOLUTIONS.map((s) => {
        const Icon = ICONS[s.icon];
        return (
          <button key={s.name} onClick={() => onGo("solutions")} className="press group flex items-center gap-3 rounded-2xl p-3 text-left hover:bg-neutral-1">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl text-on-ink transition-transform duration-300 group-hover:rotate-6" style={{ background: grad(s.c) }}><Icon className="size-5" /></span>
            <span><span className="block text-sm font-semibold">{s.name}</span><span className="block text-xs font-semibold uppercase tracking-wide" style={{ color: deep(s.c) }}>{s.stage}</span></span>
          </button>
        );
      })}
    </div>
  );
}

function ResourcesPanel({ onGo }) {
  const p = POSTS[0];
  return (
    <div className="grid gap-4 p-4 @5xl:grid-cols-[1fr_1.2fr]">
      <div className="grid gap-1">{RESOURCES.map((i) => <MenuLink key={i.id} item={i} onGo={onGo} />)}</div>
      <a href={p.url} className="press group relative flex flex-col justify-end overflow-hidden rounded-2xl p-6 text-on-ink" style={{ background: grad(p.c) }}>
        <div className="blob absolute -left-10 -top-10 size-40 rounded-full bg-on-ink/25" />
        <p className="relative text-sm font-semibold text-on-ink/80">Latest · {p.date}</p>
        <p className="relative mt-2 font-display text-xl font-semibold">{p.title}</p>
        <span className="relative mt-3 inline-flex items-center gap-2 text-sm font-semibold">Read article <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
      </a>
    </div>
  );
}

export default function Nav({ solid, onPick }) {
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [acc, setAcc] = useState(null);
  const ref = useRef(null);
  const hoverAt = useRef(0);

  useEffect(() => {
    const down = (e) => ref.current && !ref.current.contains(e.target) && setOpen(null);
    const key = (e) => e.key === "Escape" && (setOpen(null), setMobile(false));
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, []);

  const onGo = (id) => { setOpen(null); setMobile(false); setTimeout(() => go(id), 30); };
  const pick = (v, tab) => { setOpen(null); setMobile(false); onPick(v, tab); };
  const dark = !solid && !open;

  return (
    <div ref={ref} className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="relative mx-auto max-w-6xl">
        <motion.div layout transition={spring}
          className={"flex items-center justify-between gap-3 rounded-full py-2 pl-2 pr-2 transition-colors duration-300 " + (dark ? "glass" : "bg-surface shadow-soft")}>
          <button onClick={() => onGo("top")} className="rounded-full bg-surface px-3 py-1.5" aria-label="Preflex Solutions home">
            <img src={logo} alt="Preflex Solutions Pvt. Ltd." className="h-6 w-auto" />
          </button>
          <nav className="hidden items-center gap-0.5 @5xl:flex" aria-label="Main">
            {MENUS.map((m) => (
              <button key={m.id}
                onClick={() => { if (Date.now() - hoverAt.current < 450) return; setOpen((o) => (o === m.id ? null : m.id)); }}
                onMouseEnter={() => { if (open && open !== m.id) { hoverAt.current = Date.now(); setOpen(m.id); } }}
                aria-expanded={open === m.id}
                className={"press relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold " + (dark ? "text-on-ink hover:bg-on-ink/15" : "text-neutral-8 hover:text-foreground")}>
                {open === m.id && <motion.span layoutId="navPill" transition={spring} className="absolute inset-0 rounded-full bg-neutral-1" />}
                <span className="relative">{m.label}</span>
                <ChevronDown className={"relative size-4 transition-transform duration-300 " + (open === m.id ? "rotate-180" : "")} />
              </button>
            ))}
            <button onClick={() => onGo("contact")} className={"press rounded-full px-3.5 py-2 text-sm font-semibold " + (dark ? "text-on-ink hover:bg-on-ink/15" : "text-neutral-8 hover:text-foreground")}>Contact</button>
          </nav>
          <div className="flex items-center gap-2">
            <a href={mail("Consultation request")} className="press grad-cta hidden rounded-full px-5 py-2.5 text-sm font-semibold text-on-ink @md:inline-flex">Book a call</a>
            <button onClick={() => setMobile(true)} className={"press grid size-10 place-items-center rounded-full @5xl:hidden " + (dark ? "bg-on-ink/15 text-on-ink" : "bg-neutral-1")} aria-label="Open menu">
              <Menu className="size-5" />
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.div key="panel" initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={spring}
              className="absolute inset-x-0 top-full mt-2 hidden origin-top overflow-hidden rounded-3xl bg-surface text-foreground shadow-soft ring-1 ring-neutral-2 @5xl:block">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={open} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}>
                  {open === "company" && <CompanyPanel onGo={onGo} />}
                  {open === "products" && <ProductsPanel onPick={pick} />}
                  {open === "services" && <ServicesPanel onPick={pick} />}
                  {open === "solutions" && <SolutionsPanel onGo={onGo} />}
                  {open === "resources" && <ResourcesPanel onGo={onGo} />}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm @5xl:hidden" onClick={() => setMobile(false)}>
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={spring} onClick={(e) => e.stopPropagation()}
              className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-surface text-foreground shadow-soft">
              <div className="flex items-center justify-between border-b border-neutral-2 p-4">
                <img src={logo} alt="Preflex Solutions Pvt. Ltd." className="h-6 w-auto" />
                <button onClick={() => setMobile(false)} className="press grid size-10 place-items-center rounded-full bg-neutral-1" aria-label="Close menu"><X className="size-5" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                {MENUS.map((m) => (
                  <div key={m.id} className="border-b border-neutral-2 last:border-0">
                    <button onClick={() => setAcc((a) => (a === m.id ? null : m.id))} aria-expanded={acc === m.id} className="flex w-full items-center justify-between px-2 py-4 font-display text-lg font-semibold">
                      {m.label}<ChevronDown className={"size-5 transition-transform duration-300 " + (acc === m.id ? "rotate-180" : "")} />
                    </button>
                    <AnimatePresence initial={false}>
                      {acc === m.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="overflow-hidden">
                          <div className="grid gap-1 pb-3">
                            {m.id === "company" && COMPANY.map((i) => <MenuLink key={i.id} item={i} onGo={onGo} />)}
                            {m.id === "resources" && RESOURCES.map((i) => <MenuLink key={i.id} item={i} onGo={onGo} />)}
                            {(m.id === "products" || m.id === "services") && VENDORS.filter((v) => m.id === "products" || v.id !== "other").map((v) => (
                              <button key={v.id} onClick={() => pick(v.id, m.id)} className="press flex items-center gap-3 rounded-xl px-3 py-2.5 text-left font-semibold hover:bg-neutral-1">
                                <span className="size-2.5 rounded-full" style={{ background: col(v.c) }} />{v.name}{m.id === "services" ? " Services" : ""}
                              </button>
                            ))}
                            {m.id === "solutions" && SOLUTIONS.map((s) => (
                              <button key={s.name} onClick={() => onGo("solutions")} className="press flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold hover:bg-neutral-1">
                                <span className="size-2.5 rounded-full" style={{ background: col(s.c) }} />{s.name}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
                <button onClick={() => onGo("contact")} className="w-full px-2 py-4 text-left font-display text-lg font-semibold">Contact</button>
              </div>
              <div className="grid gap-2 border-t border-neutral-2 p-4">
                <a href={mail("Consultation request")} className="press grad-cta rounded-full px-5 py-3 text-center font-semibold text-on-ink">Book a call</a>
                <a href={tel(PHONE_1)} className="press flex items-center justify-center gap-2 rounded-full bg-neutral-1 px-5 py-3 font-semibold"><Phone className="size-4" /><span className="tnum">{PHONE_1}</span></a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

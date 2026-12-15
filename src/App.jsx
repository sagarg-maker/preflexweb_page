import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, animate, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone, Plus, Sparkles, Quote } from "lucide-react";
import Nav, { ICONS } from "./Nav";
import StackLoop from "./StackLoop";
import logo from "./assets/L1.webp";
import heroImg from "./assets/hero.webp";
import coverAi from "./assets/cover-ai.webp";
import coverClickup from "./assets/cover-clickup.webp";
import coverMigration from "./assets/cover-migration.webp";
import coverSecurity from "./assets/cover-security.webp";
import {
  SALES_EMAIL, PHONE_1, PHONE_2, ADDRESS, BLOG_URL, CHIPS, PARTNERS, STATS, APPROACH, VENDORS, SOLUTIONS, THREE_PS, APPROACH_POINTS,
  STORY, MISSION, VISION, INDUSTRIES, CASES, POSTS, FAQS,
} from "./data";
import { spring, col, tint, deep, grad, tel, mail, go, Reveal, Eyebrow, SectionHead, PillButton } from "./ui";

const COVERS = { ai: coverAi, clickup: coverClickup, migration: coverMigration, security: coverSecurity, hero: heroImg };

function Chip({ chip, mx, my, i }) {
  const depth = 14 + (i % 3) * 10;
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ left: chip.x, top: chip.y, x, y }} className="absolute hidden @6xl:block"
      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 0.6 + i * 0.12 }}>
      <div className="bob glass flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium text-on-ink" style={{ animationDelay: `${chip.d}s` }}>
        <span className="grid size-6 place-items-center rounded-full" style={{ background: col(chip.c) }}><Sparkles className="size-3.5 text-on-ink" /></span>
        {chip.t}
      </div>
    </motion.div>
  );
}

function Hero({ heroRef }) {
  const rawX = useMotionValue(0), rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 }), my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const words = ["One", "stop", "shop", "for", "all", "your"];
  return (
    <section id="top" ref={heroRef} className="p-2 @3xl:p-3">
      <div onMouseMove={onMove} className="relative flex min-h-160 flex-col overflow-hidden rounded-3xl text-on-ink @3xl:min-h-180">
        <img src={heroImg} alt="" className="kenburns absolute inset-0 size-full object-cover" />
        <div className="hero-shade absolute inset-0" />
        {CHIPS.map((c, i) => <Chip key={c.t} chip={c} mx={mx} my={my} i={i} />)}

        <div className="relative z-[1] mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-12 pt-28 text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={spring}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
            <span className="size-2 rounded-full bg-operate" /> Proven Certified Solutions
          </motion.p>
          <h1 className="display-tight mt-8 font-display text-4xl font-semibold @md:text-5xl @3xl:text-7xl">
            {words.map((w, i) => (
              <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 30, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ ...spring, delay: 0.1 + i * 0.05 }}>
                {w}&nbsp;
              </motion.span>
            ))}
            <motion.span className="grad-text inline-block" initial={{ opacity: 0, y: 30, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ ...spring, delay: 0.45 }}>
              DevSecOps needs.
            </motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-8 max-w-2xl text-lg text-on-ink @3xl:text-xl">
            We align technology with your strategic vision, fortify your development pipeline with tailored DevOps tools, embed security at every step and deliver ongoing support for reliability.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.85 }} className="mt-10 flex flex-wrap justify-center gap-3">
            <PillButton onClick={() => go("services")} variant="white">Explore products & services</PillButton>
            <PillButton href={mail("Consultation request")} variant="glass">Book a free consultation</PillButton>
          </motion.div>
        </div>

        <div className="relative z-[1] px-3 pb-3 @3xl:px-8 @3xl:pb-6">
          <div className="glass marquee-wrap overflow-hidden rounded-full py-3 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div className="marquee flex w-max gap-12 pr-12">
              {[...PARTNERS, ...PARTNERS].map(([p, c], i) => (
                <span key={i} className="flex items-center gap-2 font-display text-lg font-semibold">
                  <span className="size-2.5 rounded-full" style={{ background: col(c) }} /> {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Count({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.3, ease: [0.32, 0.72, 0, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref} className="tnum">{v}</span>;
}

function About() {
  return (
    <section id="about" className="mesh-light scroll-mt-24 py-20 @3xl:py-24">
      <div className="mx-auto max-w-6xl px-5 @3xl:px-6">
        <div className="grid grid-cols-2 gap-4 @5xl:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.06} className="rounded-3xl bg-surface p-5 shadow-soft @3xl:p-6">
              <p className="display-tight font-display text-4xl font-bold @3xl:text-6xl" style={{ color: col(s.c) }}>{s.static ? s.n : <Count to={s.n} />}{s.s}</p>
              <p className="mt-2 text-sm font-medium text-neutral-7 @3xl:text-base">{s.l}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-12 @5xl:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <Eyebrow c="plan">About Preflex</Eyebrow>
            <h2 className="display-tight mt-4 font-display text-3xl font-semibold @md:text-4xl @3xl:text-5xl">Leading software reseller and <span className="grad-text-dark">IT solutions provider</span> in India.</h2>
            <p className="mt-5 text-lg text-neutral-7">Established in 2014, Preflex specializes in Project and Portfolio Management, DevSecOps, ALM, SDLC, vulnerability and security applications and Test Lifecycle Management.</p>
            <p className="mt-4 text-lg text-neutral-7">Preflex is the premier one-stop shop for business DevOps, project management and security needs. Our seamless service delivery ensures smooth DevOps processes, precise orchestration and continuous deployment.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillButton onClick={() => go("story")}>Our story</PillButton>
              <PillButton onClick={() => go("why")} variant="white">Why Preflex</PillButton>
            </div>
          </Reveal>
          <div>
            <Reveal><p className="font-display text-xl font-semibold">Our approach</p><p className="mt-1 text-neutral-7">Collaboration, agility and innovation for faster delivery of high-quality software.</p></Reveal>
            <div className="mt-6 grid gap-4">
              {APPROACH.map((a, i) => (
                <Reveal key={a.t} delay={i * 0.08}>
                  <div className="lift group relative flex gap-5 overflow-hidden rounded-3xl bg-surface p-6 shadow-soft">
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-on-ink transition-transform duration-500 group-hover:rotate-6" style={{ background: grad(a.c) }}>{a.n}</span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{a.t}</h3>
                      <p className="mt-1 text-neutral-7">{a.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Catalog({ vendor, setVendor, tab, setTab }) {
  const v = VENDORS.find((x) => x.id === vendor);
  return (
    <section id="services" className="scroll-mt-24 py-20 @3xl:py-24">
      <div className="mx-auto max-w-6xl px-5 @3xl:px-6">
        <SectionHead c="code" eyebrow="Certified products & services" title="Every platform we sell, and everything we do with it."
          text="Delivering proven certified solutions, ensuring quality through certified products and expert knowledge. Pick a partner to see its products and our services." />

        <div className="mt-12 grid grid-cols-1 gap-6 @5xl:grid-cols-[15rem_minmax(0,1fr)]">
          <Reveal className="@5xl:sticky @5xl:top-24 @5xl:self-start">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] @5xl:mx-0 @5xl:flex-col @5xl:gap-1 @5xl:overflow-visible @5xl:px-0 @5xl:pb-0" role="tablist" aria-label="Partners">
              {VENDORS.map((x) => {
                const on = x.id === vendor;
                return (
                  <button key={x.id} role="tab" aria-selected={on} onClick={() => setVendor(x.id)}
                    className="press relative flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left font-semibold @5xl:rounded-2xl"
                    style={on ? { color: "var(--color-on-ink)" } : { background: tint(x.c, 9), color: deep(x.c) }}>
                    {on && <motion.span layoutId="vendorPill" transition={spring} className="absolute inset-0 rounded-full @5xl:rounded-2xl" style={{ background: grad(x.c) }} />}
                    <span className="relative size-2.5 rounded-full" style={{ background: on ? "var(--color-on-ink)" : col(x.c) }} />
                    <span className="relative whitespace-nowrap">{x.name}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div key={v.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={spring} className="min-w-0">
              <div className="relative overflow-hidden rounded-3xl p-6 text-on-ink @3xl:p-10" style={{ background: grad(v.c) }}>
                <div className="blob absolute -bottom-24 -right-10 size-72 rounded-full bg-on-ink/25" />
                <p className="relative inline-flex rounded-full bg-on-ink/20 px-3 py-1 text-sm font-semibold">{v.badge}</p>
                <h3 className="display-tight relative mt-4 font-display text-4xl font-semibold @3xl:text-5xl">{v.name}</h3>
                <p className="relative mt-4 max-w-2xl text-lg text-on-ink/90">{v.pitch}</p>
                <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-3">
                    <a href={mail(`${v.name} licence quote`)} className="press inline-flex items-center gap-2 rounded-full bg-surface px-5 py-2.5 text-sm font-semibold text-foreground">Get a quote <ArrowUpRight className="size-4" /></a>
                    <a href={mail(`${v.name} services enquiry`)} className="press inline-flex items-center gap-2 rounded-full bg-on-ink/20 px-5 py-2.5 text-sm font-semibold hover:bg-on-ink/30">Talk to a specialist</a>
                  </div>
                  <div className="flex rounded-full bg-on-ink/15 p-1 text-sm" role="radiogroup" aria-label="View">
                    {[["products", `Products (${v.groups.length})`], ["services", `Services (${v.services.length})`]].map(([id, l]) => (
                      <button key={id} role="radio" aria-checked={tab === id} onClick={() => setTab(id)}
                        className={"press relative rounded-full px-4 py-1.5 font-semibold " + (tab === id ? "text-foreground" : "text-on-ink")}>
                        {tab === id && <motion.span layoutId="tabPill" transition={spring} className="absolute inset-0 rounded-full bg-surface" />}
                        <span className="relative">{l}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {tab === "products" ? (
                  <motion.div key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-5 grid gap-4 @3xl:grid-cols-2">
                    {v.groups.map((g, i) => (
                      <motion.div key={g.t} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { ...spring, delay: i * 0.05 } }}
                        className="lift group rounded-3xl bg-surface p-6 shadow-soft">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-display text-xl font-semibold">{g.t}</h4>
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-on-ink transition-transform duration-500 group-hover:-rotate-6" style={{ background: grad(v.c) }}>{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <p className="mt-2 text-neutral-7">{g.d}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {g.apps.map((a) => (
                            <span key={a} className="inline-flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-sm font-semibold" style={{ background: tint(v.c, 11), color: deep(v.c) }}>
                              <span className="grid size-6 place-items-center rounded-full text-xs font-bold text-on-ink" style={{ background: col(v.c) }}>{a.replace(/[^A-Za-z0-9]/g, "")[0]}</span>{a}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-5 grid gap-4 @3xl:grid-cols-2">
                    {v.services.map(([t, d], i) => (
                      <motion.div key={t} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { ...spring, delay: i * 0.04 } }}
                        className="lift flex gap-4 rounded-3xl bg-surface p-6 shadow-soft">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full" style={{ background: tint(v.c, 16) }}><Check className="size-5" strokeWidth={3} style={{ color: col(v.c) }} /></span>
                        <div><h4 className="font-display text-lg font-semibold">{t}</h4><p className="mt-1 text-neutral-7">{d}</p></div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" className="mesh-light scroll-mt-24 py-20 @3xl:py-24">
      <div className="mx-auto max-w-6xl px-5 @3xl:px-6">
        <SectionHead center c="release" eyebrow="Build your stack" title={<>Your DevSecOps stack in <span className="grad-text-dark">ten seconds.</span></>}
          text="Tap the lifecycle stages you need. See the tools we license and the services we wrap around them, then send it to our sales team." />
        <Reveal delay={0.1} className="mt-12"><StackLoop /></Reveal>
      </div>
    </section>
  );
}

function Ticker() {
  const words = ["LICENSING", "IMPLEMENTATION", "CLOUD MIGRATION", "DEVSECOPS", "ITSM", "APPSEC", "TRAINING", "POST-SALES SUPPORT"];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden py-8">
      <div className="ticker-band -mx-6 -rotate-2 py-4 shadow-soft">
        <div className="marquee-fast flex w-max gap-10 pr-10 font-display text-xl font-bold text-on-ink @3xl:text-2xl">
          {row.map((w, i) => <span key={i} className="flex items-center gap-10">{w}<Sparkles className="size-5 opacity-80" /></span>)}
        </div>
      </div>
    </div>
  );
}

function Solutions() {
  const stages = [["All", "release"], ["Plan", "plan"], ["Build", "code"], ["Secure", "secure"], ["Operate", "operate"]];
  const [f, setF] = useState("All");
  const list = SOLUTIONS.filter((s) => f === "All" || s.stage === f);
  return (
    <section id="solutions" className="scroll-mt-24 py-20 @3xl:py-24">
      <div className="mx-auto max-w-6xl px-5 @3xl:px-6">
        <SectionHead c="build" eyebrow="Solutions Hub" title="Unified DevOps excellence with Preflex." text="A curated collection of solutions tailored to optimize your DevSecOps practices.">
          <div className="flex flex-wrap gap-2">
            {stages.map(([s, c]) => (
              <button key={s} onClick={() => setF(s)} className="press rounded-full px-4 py-2 text-sm font-semibold"
                style={f === s ? { background: col(c), color: "var(--color-on-ink)" } : { background: tint(c, 10), color: deep(c) }}>{s}</button>
            ))}
          </div>
        </SectionHead>
        <motion.div layout className="mt-12 grid gap-5 @3xl:grid-cols-2 @5xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <motion.a layout key={s.name} href={mail(`Solutions Hub: ${s.name}`)}
                  initial={{ opacity: 0, scale: 0.94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0, transition: { ...spring, delay: i * 0.035 } }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
                  className="lift group relative flex flex-col overflow-hidden rounded-3xl bg-surface p-6 shadow-soft">
                  <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: grad(s.c) }} />
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" style={{ background: grad(s.c) }}><Icon className="size-6 text-on-ink" /></span>
                    <span className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide" style={{ background: tint(s.c), color: deep(s.c) }}>{s.stage}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold">{s.name}</h3>
                  <p className="mt-2 flex-1 text-neutral-7">{s.text}</p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {s.tools.map((t) => <span key={t} className="rounded-full bg-neutral-1 px-2.5 py-1 text-xs font-medium text-neutral-8">{t}</span>)}
                  </div>
                </motion.a>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="why" className="scroll-mt-24 px-2 py-3 @3xl:px-3">
      <div className="mesh-ink relative overflow-hidden rounded-3xl py-20 text-on-ink @3xl:py-24">
        <div className="mx-auto max-w-6xl px-5 @3xl:px-6">
          <div className="grid gap-10 @5xl:grid-cols-[1fr_1.5fr]">
            <Reveal>
              <Eyebrow light>Why Preflex</Eyebrow>
              <h2 className="display-tight mt-4 font-display text-3xl font-semibold @md:text-4xl @3xl:text-5xl">"Your time is <span className="grad-text">our value.</span>"</h2>
              <p className="mt-4 text-lg text-on-ink-muted">Now get the Preflex advantage, authorized and trusted by a 500+ client base.</p>
              <div className="mt-8"><PillButton href={mail("Consultation request")} variant="white">Talk to our team</PillButton></div>
            </Reveal>
            <div className="grid gap-4 @3xl:grid-cols-3">
              {THREE_PS.map((p, i) => (
                <Reveal key={p.t} delay={i * 0.08}>
                  <div className="glass lift h-full rounded-3xl p-6">
                    <span className="grid size-12 place-items-center rounded-2xl font-display text-sm font-bold" style={{ background: grad(p.c) }}>{p.n}</span>
                    <h3 className="mt-5 font-display text-xl font-semibold">{p.t}</h3>
                    <p className="mt-2 text-on-ink-muted">{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.1} className="mt-12">
            <p className="font-display text-xl font-semibold">Our approach</p>
            <ul className="mt-5 grid gap-3 @3xl:grid-cols-2">
              {APPROACH_POINTS.map((t, i) => (
                <motion.li key={t} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="flex items-start gap-3 rounded-2xl bg-on-ink/10 p-4 ring-1 ring-on-ink/10">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full" style={{ background: col(["plan", "release", "operate", "build"][i % 4]) }}><Check className="size-3.5" strokeWidth={3} /></span>{t}
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Story() {
  const [i, setI] = useState(STORY.length - 1);
  const s = STORY[i];
  return (
    <section id="story" className="scroll-mt-24 py-20 @3xl:py-24">
      <div className="mx-auto max-w-6xl px-5 @3xl:px-6">
        <SectionHead c="operate" eyebrow="Our story" title="Twelve years of milestones that shaped Preflex." text="From a boutique solutions provider to a national multi-pillar technology partner." />
        <Reveal delay={0.05} className="relative mt-12">
          <div className="absolute inset-x-0 top-7 hidden h-1 rounded-full bg-neutral-2 @3xl:block" />
          <motion.div className="absolute left-0 top-7 hidden h-1 origin-left rounded-full @3xl:block" style={{ background: "linear-gradient(90deg, var(--color-plan), var(--color-release), var(--color-operate))" }}
            animate={{ width: `${(i / (STORY.length - 1)) * 100}%` }} transition={spring} />
          <div className="relative grid grid-cols-3 gap-3 @3xl:grid-cols-6">
            {STORY.map((x, k) => (
              <button key={x.y} onClick={() => setI(k)} onMouseEnter={() => setI(k)} className="press flex flex-col items-center gap-3">
                <motion.span animate={{ scale: k === i ? 1.15 : 1 }} transition={spring}
                  className="grid size-14 place-items-center rounded-full font-display text-sm font-bold shadow-soft"
                  style={k <= i ? { background: grad(x.c), color: "var(--color-on-ink)" } : { background: "var(--color-surface)", color: deep(x.c) }}>{x.y}</motion.span>
                <span className={"text-center text-sm font-semibold " + (k === i ? "" : "text-neutral-7")}>{x.t}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={s.y} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring}
              className="relative mt-10 grid overflow-hidden rounded-3xl bg-surface shadow-soft @3xl:grid-cols-[14rem_1fr]">
              <div className="flex items-center justify-center p-8 text-on-ink" style={{ background: grad(s.c) }}>
                <p className="display-tight font-display text-6xl font-bold">{s.y}</p>
              </div>
              <div className="p-8">
                <p className="font-display text-2xl font-semibold">{s.t}</p>
                <p className="mt-2 text-lg text-neutral-7">{s.d}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <div className="mt-8 grid gap-4 @3xl:grid-cols-2">
          {[["Mission", MISSION, "plan"], ["Vision", VISION, "release"]].map(([t, d, c], k) => (
            <Reveal key={t} delay={k * 0.08}>
              <div className="lift relative h-full overflow-hidden rounded-3xl bg-surface p-8 shadow-soft">
                <div className="blob absolute -right-16 -top-16 size-48 rounded-full opacity-40" style={{ background: col(c) }} />
                <Quote className="relative size-8" style={{ color: col(c) }} />
                <h3 className="relative mt-4 font-display text-2xl font-semibold">{t}</h3>
                <p className="relative mt-2 text-neutral-7">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div id="industries" className="scroll-mt-28 mt-16">
          <Reveal><p className="font-display text-2xl font-semibold">Industries we cater to</p></Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            {INDUSTRIES.map(([n, c], k) => (
              <motion.span key={n} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ ...spring, delay: k * 0.04 }}
                className="press inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold hover:-translate-y-0.5" style={{ background: tint(c, 13), color: deep(c) }}>
                <span className="size-2.5 rounded-full" style={{ background: col(c) }} />{n}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section id="cases" className="mesh-light scroll-mt-24 py-20 @3xl:py-24">
      <div className="mx-auto max-w-6xl px-5 @3xl:px-6">
        <SectionHead c="code" eyebrow="Case studies" title="Real migrations. Real rollouts. Real results." text="How Preflex teams have solved project management, ITSM and security challenges for clients." />
        <div className="mt-12 grid gap-5 @3xl:grid-cols-2 @5xl:grid-cols-3">
          {CASES.map((k, i) => (
            <Reveal key={k.t} delay={(i % 3) * 0.06}>
              <a href={k.url} className="lift group flex h-full flex-col overflow-hidden rounded-3xl bg-surface shadow-soft">
                <div className="relative overflow-hidden p-6 text-on-ink" style={{ background: grad(k.c) }}>
                  <div className="blob absolute -right-10 -top-10 size-40 rounded-full bg-on-ink/25" />
                  <p className="relative display-tight font-display text-5xl font-bold">{k.metric}</p>
                  <p className="relative text-sm font-semibold text-on-ink/85">{k.unit}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <span className="rounded-full px-2.5 py-1" style={{ background: tint(k.c), color: deep(k.c) }}>{k.product}</span>
                    <span className="rounded-full bg-neutral-1 px-2.5 py-1 text-neutral-8">{k.industry}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{k.t}</h3>
                  <p className="mt-2 flex-1 text-neutral-7">{k.d}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: deep(k.c) }}>Read case study <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insights() {
  const cats = ["All", ...Array.from(new Set(POSTS.map((p) => p.cat)))];
  const [c, setC] = useState("All");
  const list = POSTS.filter((p) => c === "All" || p.cat === c);
  return (
    <section id="insights" className="scroll-mt-24 py-20 @3xl:py-24">
      <div className="mx-auto max-w-6xl px-5 @3xl:px-6">
        <SectionHead c="secure" eyebrow="Blogs & insights" title="Latest from the Preflex blog." text="Implementation deep dives, events and product news from our team.">
          <div className="flex flex-wrap gap-2">
            {cats.map((x) => (
              <button key={x} onClick={() => setC(x)}
                className={"press rounded-full px-4 py-2 text-sm font-semibold " + (c === x ? "grad-cta text-on-ink" : "bg-surface text-neutral-8 shadow-soft hover:text-foreground")}>{x}</button>
            ))}
          </div>
        </SectionHead>
        <motion.div layout className="mt-12 grid gap-6 @3xl:grid-cols-2 @5xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.a layout key={p.title} href={p.url} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { ...spring, delay: i * 0.05 } }} exit={{ opacity: 0, scale: 0.95 }}
                className="lift group flex flex-col overflow-hidden rounded-3xl bg-surface shadow-soft">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={COVERS[p.img]} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-on-ink" style={{ background: col(p.c) }}>{p.cat}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-medium text-neutral-7 tnum">{p.date}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-neutral-7">{p.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: deep(p.c) }}>Read article <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
        <Reveal className="mt-10 flex justify-center"><PillButton href={BLOG_URL} variant="white">View all articles</PillButton></Reveal>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  const colors = ["release", "plan", "build", "operate", "secure", "code", "atlassian"];
  return (
    <section id="faq" className="mesh-light scroll-mt-24 py-20 @3xl:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 @3xl:px-6 @5xl:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <Eyebrow c="plan">FAQs</Eyebrow>
          <h2 className="display-tight mt-4 font-display text-3xl font-semibold @md:text-4xl @3xl:text-5xl">Questions, answered.</h2>
          <p className="mt-4 text-lg text-neutral-7">Something else? <a href={mail("Question")} className="font-semibold text-primary hover:underline">Email the sales team</a>.</p>
        </Reveal>
        <div className="grid gap-3">
          {FAQS.map((f, i) => {
            const on = open === i, c = colors[i % colors.length];
            return (
              <Reveal key={f.q} delay={i * 0.03}>
                <div className="overflow-hidden rounded-2xl bg-surface shadow-soft" style={on ? { boxShadow: `inset 4px 0 0 ${col(c)}, 0 16px 40px -18px ${tint(c, 50)}` } : undefined}>
                  <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-lg font-semibold">
                    {f.q}
                    <motion.span animate={{ rotate: on ? 45 : 0 }} transition={spring} className="grid size-8 shrink-0 place-items-center rounded-full" style={{ background: on ? col(c) : tint(c), color: on ? "var(--color-on-ink)" : deep(c) }}><Plus className="size-4" /></motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="overflow-hidden">
                        <p className="px-6 pb-6 text-neutral-7">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-2 py-3 @3xl:px-3">
      <div className="relative overflow-hidden rounded-3xl px-5 py-20 text-on-ink @3xl:px-16 @3xl:py-24">
        <img src={heroImg} alt="" className="kenburns absolute inset-0 size-full object-cover" />
        <div className="hero-shade absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 @5xl:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h2 className="display-tight font-display text-3xl font-semibold @md:text-4xl @3xl:text-6xl">Now prepare your business for <span className="grad-text">future security challenges.</span></h2>
            <p className="mt-5 max-w-xl text-lg text-on-ink">Talk to Preflex about licensing, implementation, migration and support for your DevSecOps stack.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillButton href={mail("Consultation request")} variant="white">Book a free consultation</PillButton>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass grid gap-2 rounded-3xl p-3">
              {[[Phone, PHONE_1, tel(PHONE_1), "operate"], [Phone, PHONE_2, tel(PHONE_2), "build"], [Mail, SALES_EMAIL, `mailto:${SALES_EMAIL}`, "release"]].map(([Icon, t, h, c]) => (
                <a key={t} href={h} className="press flex items-center gap-4 rounded-2xl p-3 hover:bg-on-ink/10">
                  <span className="grid size-11 place-items-center rounded-xl" style={{ background: grad(c) }}><Icon className="size-5" /></span>
                  <span className="font-semibold tnum">{t}</span>
                </a>
              ))}
              <div className="flex items-start gap-4 rounded-2xl p-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl" style={{ background: grad("plan") }}><MapPin className="size-5" /></span>
                <span className="text-on-ink/90">{ADDRESS}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer({ onPick }) {
  const cols = [
    ["Company", [["About Preflex", "about"], ["Our Story", "story"], ["Why Preflex", "why"], ["Industries", "industries"]]],
    ["Resources", [["Solutions Hub", "solutions"], ["Case studies", "cases"], ["Blogs", "insights"], ["FAQs", "faq"]]],
  ];
  return (
    <footer className="px-2 pb-3 @3xl:px-3">
      <div className="mesh-ink rounded-3xl px-5 py-14 text-on-ink @3xl:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 @3xl:grid-cols-2 @5xl:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="inline-block rounded-full bg-surface px-4 py-2"><img src={logo} alt="Preflex Solutions Pvt. Ltd." className="h-6 w-auto" /></span>
            <p className="mt-5 max-w-sm text-on-ink-muted">The premier one-stop shop for business DevOps, project management and security needs.</p>
            <div className="mt-5 flex gap-3">
              <a href="https://www.linkedin.com/company/preflex-solutions-private-limited/" className="press glass rounded-full px-4 py-1.5 text-sm font-semibold">LinkedIn</a>
              <a href="https://www.facebook.com/Preflexsol/" className="press glass rounded-full px-4 py-1.5 text-sm font-semibold">Facebook</a>
            </div>
          </div>
          <div>
            <p className="font-display font-semibold">Products</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-on-ink-muted @5xl:grid-cols-1">
              {VENDORS.map((v) => <li key={v.id}><button onClick={() => onPick(v.id, "products")} className="text-left hover:text-on-ink">{v.name}</button></li>)}
            </ul>
          </div>
          {cols.map(([h, items]) => (
            <div key={h}>
              <p className="font-display font-semibold">{h}</p>
              <ul className="mt-4 grid gap-2 text-on-ink-muted">
                {items.map(([l, id]) => <li key={id}><button onClick={() => go(id)} className="text-left hover:text-on-ink">{l}</button></li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-6xl border-t border-on-ink/15 pt-6 text-sm text-on-ink-muted">© 2026 Preflex Solutions Pvt. Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function App() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { margin: "-90px 0px 0px 0px" });
  const [vendor, setVendor] = useState(VENDORS[0].id);
  const [tab, setTab] = useState("products");
  const onPick = (v, t) => { setVendor(v); setTab(t); setTimeout(() => go("services"), 30); };
  return (
    <div className="@container min-h-screen bg-background text-foreground">
      <Nav solid={!heroInView} onPick={onPick} />
      <main>
        <Hero heroRef={heroRef} />
        <About />
        <Catalog vendor={vendor} setVendor={setVendor} tab={tab} setTab={setTab} />
        <Ticker />
        <Stack />
        <Solutions />
        <Why />
        <Story />
        <Cases />
        <Insights />
        <Faq />
        <Contact />
      </main>
      <Footer onPick={onPick} />
    </div>
  );
}

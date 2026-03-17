"use client";

import Image from "next/image";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Binary,
  Bot,
  Gauge,
  Map,
  ScanSearch,
  TableProperties,
} from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";

const services = [
  {
    id: "technical-audit",
    title: "Technical Audit",
    description:
      "A precise, engineering-grade audit that identifies crawl, render, and indexation blockers—mapped to revenue-critical templates.",
    icon: ScanSearch,
    bullets: ["Prioritized backlog", "Exact URLs + fixes", "Verification plan"],
    image: "/assets/audit.png",
    imageAlt: "3D technical render: technical audit",
  },
  {
    id: "information-architecture",
    title: "Information Architecture",
    description:
      "A scalable site structure designed for discovery: clean hierarchies, internal linking flows, and template-level governance.",
    icon: Map,
    bullets: ["Template mapping", "Internal link flows", "Scalable IA rules"],
    image: "/assets/structure.png",
    imageAlt: "3D technical render: information architecture",
  },
  {
    id: "scale-trajectory",
    title: "Scale & Trajectory",
    description:
      "Turn technical SEO into compounding momentum with monitoring, regression-proof releases, and KPI-driven iteration loops.",
    icon: Bot,
    bullets: ["Monitoring + alerts", "Regression-proof releases", "KPI roadmap"],
    image: "/assets/growth.png",
    imageAlt: "3D technical render: scale and trajectory",
  },
  {
    id: "neural-indexing",
    title: "Neural Indexing",
    description:
      "Remove indexation friction by aligning rendering, signals, and crawl behavior—so the right pages surface consistently.",
    icon: Binary,
    bullets: ["Render diagnostics", "Signal hygiene", "Crawl budget tuning"],
    image: "/assets/index.png",
    imageAlt: "3D technical render: neural indexing",
  },
  {
    id: "ai-readiness",
    title: "AI Readiness",
    description:
      "Prepare for next-gen discovery with entity clarity, schema coverage, and technical trust signals that compound over time.",
    icon: TableProperties,
    bullets: ["Entity clarity", "Schema coverage", "Retrieval support"],
    image: "/assets/ai.png",
    imageAlt: "3D technical render: AI readiness",
  },
  {
    id: "performance-pulse",
    title: "Performance Pulse",
    description:
      "A performance program built around Core Web Vitals and user-perceived speed—instrumented, shipped, and validated end-to-end.",
    icon: Gauge,
    bullets: ["LCP/INP/CLS targets", "Perf budgets", "Field validation"],
    image: "/assets/performance.png",
    imageAlt: "3D technical render: performance pulse",
    blend: "screen" as const,
  },
];

type Service = (typeof services)[number];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduce = useReducedMotion();
  const Icon = service.icon;
  const float = useMemo(
    () => ({
      y: [0, -10 - (index % 3) * 1.5, 0],
      rotate: [0, -1.2 + (index % 3) * 0.35, 0],
    }),
    [index],
  );

  return (
    <motion.article aria-label={service.title} className="relative h-full">
      <motion.div
        whileHover={reduce ? undefined : { y: -3 }}
        transition={{ duration: 0.22 }}
        className="group relative h-full rounded-3xl bg-white p-6 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950/4 ring-1 ring-black/10">
            <Icon className="h-5 w-5 text-slate-950" aria-hidden={true} />
          </div>
          <div className="min-w-0">
            <h3 className="font-[family-name:var(--font-heading)] text-base font-bold tracking-[-0.02em] text-slate-950">
              {service.title}
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              {service.description}
            </p>
          </div>
        </div>

        <ul className="mt-4 space-y-2 text-sm text-slate-700">
          {service.bullets.map((b) => (
            <li key={b} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-950/40" />
              <span className="min-w-0">{b}</span>
            </li>
          ))}
        </ul>

        <motion.div
          aria-hidden={true}
          className={[
            "pointer-events-none absolute -right-5 -top-10 hidden select-none lg:block",
            service.blend === "screen" ? "mix-blend-screen" : "",
          ].join(" ")}
          animate={reduce ? undefined : float}
          transition={
            reduce
              ? undefined
              : {
                  duration: 8.4,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: (index % 5) * 0.22,
                }
          }
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            width={280}
            height={280}
            quality={95}
            className="opacity-95 drop-shadow-[0_24px_70px_rgba(2,6,23,0.10)]"
          />
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

export function ServiceGrid() {
  const sectionId = useId();
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const easePremium = useMemo(() => [0.16, 1, 0.3, 1] as const, []);

  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeId]);

  const bento = [
    "lg:col-span-7 lg:row-span-2",
    "lg:col-span-5 lg:row-span-1",
    "lg:col-span-5 lg:row-span-1",
    "lg:col-span-7 lg:row-span-1",
    "lg:col-span-7 lg:row-span-1",
    "lg:col-span-5 lg:row-span-2",
  ];

  const active = useMemo(
    () => services.find((s) => s.id === activeId) ?? null,
    [activeId],
  );

  const container = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: reduce
          ? undefined
          : { staggerChildren: 0.06, delayChildren: 0.06 },
      },
    }),
    [reduce],
  );

  const item = useMemo(
    () => ({
      hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: reduce
          ? undefined
          : { duration: 0.55, ease: easePremium },
      },
    }),
    [easePremium, reduce],
  );

  return (
    <section
      id="services"
      className="px-4 pt-16 md:pt-20"
      aria-labelledby="services-title"
    >
      <div className="mx-auto w-full max-w-6xl">
        <header>
          <h2
            id="services-title"
            className="text-balance font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-3xl"
          >
            Services built for technical teams
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-base leading-7 text-slate-700">
            Our work looks like engineering: instrumentation, reproducible fixes,
            and clean documentation your team can ship confidently.
          </p>
        </header>

        <LayoutGroup id={`${sectionId}-services`}>
          <motion.div
            variants={container}
            initial={reduce ? undefined : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
            className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[1fr]"
          >
            {services.map((s, i) => (
              <motion.button
                key={s.id}
                type="button"
                variants={item}
                onClick={() => setActiveId(s.id)}
                className={[
                  "h-full text-left",
                  "rounded-3xl focus-ring",
                  bento[i] ?? "lg:col-span-6",
                ].join(" ")}
                aria-haspopup="dialog"
                aria-controls={`${sectionId}-service-dialog`}
                aria-expanded={activeId === s.id}
              >
                <motion.div layoutId={`service-card-${s.id}`}>
                  <ServiceCard service={s} index={i} />
                </motion.div>
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence>
            {active ? (
              <motion.div
                id={`${sectionId}-service-dialog`}
                role="dialog"
                aria-modal="true"
                aria-label={`${active.title} details`}
                initial={reduce ? undefined : { opacity: 0 }}
                animate={reduce ? undefined : { opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                className="fixed inset-0 z-50 grid place-items-center p-4"
                onClick={() => setActiveId(null)}
              >
                <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" />

                <motion.div
                  layoutId={`service-card-${active.id}`}
                  className="relative w-full max-w-3xl cursor-default rounded-3xl bg-white p-6 shadow-[0_30px_120px_rgba(2,6,23,0.16)]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-600">
                        Service detail
                      </p>
                      <h3 className="mt-2 text-balance font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-[-0.03em] text-slate-950">
                        {active.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-slate-700">
                        {active.description}
                      </p>
                    </div>

                    <motion.div
                      aria-hidden={true}
                      className={[
                        "relative hidden h-28 w-28 shrink-0 place-items-center rounded-2xl bg-slate-950/4 ring-1 ring-black/10 sm:grid",
                        active.blend === "screen" ? "mix-blend-screen" : "",
                      ].join(" ")}
                      animate={
                        reduce
                          ? undefined
                          : {
                              y: [0, -8, 0],
                              rotate: [0, 0.9, 0],
                            }
                      }
                      transition={
                        reduce
                          ? undefined
                          : {
                              duration: 6.6,
                              ease: "easeInOut",
                              repeat: Infinity,
                            }
                      }
                    >
                      <Image
                        src={active.image}
                        alt={active.imageAlt}
                        width={156}
                        height={156}
                        quality={92}
                        className="pointer-events-none select-none opacity-95 drop-shadow-[0_22px_70px_rgba(2,6,23,0.16)]"
                      />
                    </motion.div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {active.bullets.map((b) => (
                      <div
                        key={b}
                        className="rounded-2xl bg-slate-950/3 p-4 ring-1 ring-black/10"
                      >
                        <p className="text-sm font-semibold text-slate-950">{b}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-700">
                          Executable recommendations with verification and clear
                          ownership—built to ship.
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-600">
                      Click outside to close. Press Esc to close.
                    </p>
                    <button
                      type="button"
                      className="focus-ring inline-flex h-10 items-center justify-center rounded-2xl bg-slate-950 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-900"
                      onClick={() => setActiveId(null)}
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </section>
  );
}


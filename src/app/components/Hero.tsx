"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Reveal } from "./motion/Reveal";
import { motion, useReducedMotion } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pt-20 md:pt-24"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-white hero-glow" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="inline-flex">
          <span className="inline-flex items-center gap-2 rounded-full bg-black/5 px-4 py-2 text-xs font-semibold text-slate-700 ring-1 ring-black/10 backdrop-blur-3xl">
            <Sparkles className="h-4 w-4 text-sky-600" aria-hidden={true} />
            Technical SEO that feels like product engineering
          </span>
        </Reveal>

        <div className="mt-7 grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal>
              <h1
                id="hero-title"
                className="font-[family-name:var(--font-heading)] text-balance text-4xl font-extrabold tracking-[-0.055em] text-slate-950 sm:text-5xl lg:text-6xl"
              >
                Fix crawlability, speed & structured data — and turn technical SEO
                into compounding growth.
              </h1>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                Astra is a premium Technical SEO agency for teams that ship fast.
                We diagnose indexation blockers, improve Core Web Vitals, and
                harden your site architecture so rankings scale reliably.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <MagneticButton
                  href="#audit"
                  className="focus-ring group inline-flex h-12 items-center justify-center rounded-2xl bg-slate-950 px-6 text-sm font-semibold text-white shadow-[0_20px_60px_rgba(2,6,23,0.18)] transition hover:bg-slate-900"
                >
                  Free SEO Audit
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden={true} />
                </MagneticButton>
                <Link
                  href="#services"
                  className="focus-ring inline-flex h-12 items-center justify-center rounded-2xl bg-black/5 px-6 text-sm font-semibold text-slate-950 ring-1 ring-black/10 transition hover:bg-black/7"
                >
                  Explore services
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-8 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-black/10 shadow-sm backdrop-blur-3xl">
                  <dt className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <Zap className="h-4 w-4 text-sky-600" aria-hidden={true} />
                    Speed
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-950">
                    Core Web Vitals upgrades
                  </dd>
                </div>
                <div className="rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-black/10 shadow-sm backdrop-blur-3xl">
                  <dt className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <ShieldCheck
                      className="h-4 w-4 text-sky-600"
                      aria-hidden={true}
                    />
                    Indexation
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-950">
                    Crawl budget & render fixes
                  </dd>
                </div>
                <div className="rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-black/10 shadow-sm backdrop-blur-3xl">
                  <dt className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <Sparkles className="h-4 w-4 text-sky-600" aria-hidden={true} />
                    SERP
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-950">
                    Schema for rich results
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <aside aria-label="Audit and AI preview" className="relative">
              <motion.div
                aria-hidden={true}
                className="pointer-events-none relative mx-auto h-[420px] w-full max-w-[420px]"
                style={{ perspective: 900 }}
              >
                <motion.div
                  className="absolute right-0 top-10"
                  animate={
                    reduce
                      ? undefined
                      : { y: [0, -10, 0], rotate: [0, 1.2, 0] }
                  }
                  transition={
                    reduce
                      ? undefined
                      : { duration: 8.2, ease: "easeInOut", repeat: Infinity }
                  }
                >
                  <Image
                    src="/assets/audit.png"
                    alt="3D technical render: audit"
                    width={360}
                    height={360}
                    quality={95}
                    priority
                    className="select-none drop-shadow-[0_28px_90px_rgba(2,6,23,0.18)]"
                  />
                </motion.div>

                <motion.div
                  className="absolute left-6 top-44"
                  animate={
                    reduce
                      ? undefined
                      : { y: [0, -12, 0], rotate: [0, -1.0, 0] }
                  }
                  transition={
                    reduce
                      ? undefined
                      : {
                          duration: 9.0,
                          ease: "easeInOut",
                          repeat: Infinity,
                          delay: 0.4,
                        }
                  }
                >
                  <Image
                    src="/assets/ai.png"
                    alt="3D technical render: AI readiness"
                    width={320}
                    height={320}
                    quality={95}
                    className="select-none drop-shadow-[0_26px_85px_rgba(2,6,23,0.16)]"
                  />
                </motion.div>
              </motion.div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}


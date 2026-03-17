"use client";

import { Reveal } from "./motion/Reveal";

const steps = [
  {
    title: "Diagnose",
    detail:
      "We crawl like a search engine, inspect rendering, and map indexation to revenue-critical templates.",
  },
  {
    title: "Prioritize",
    detail:
      "You get a backlog ordered by impact × effort, with clear owners and acceptance criteria.",
  },
  {
    title: "Ship",
    detail:
      "We collaborate with your engineers to implement fixes, then validate outcomes in Search Console and field data.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="px-4 pt-16 md:pt-20"
      aria-labelledby="process-title"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <h2
            id="process-title"
            className="text-balance font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-3xl"
          >
            A clean process, engineered for clarity
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 max-w-2xl text-pretty text-base leading-7 text-slate-700">
            No vanity checklists. Just technical analysis, executable fixes, and
            measurable outcomes.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={0.05 + i * 0.04}>
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold text-slate-600">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-[-0.03em] text-slate-950">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {s.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


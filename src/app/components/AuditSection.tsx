"use client";

import { useId, useState } from "react";
import { Reveal } from "./motion/Reveal";
import { ArrowRight } from "lucide-react";
import { MagneticPress } from "./MagneticButton";

type Status = "idle" | "submitting" | "success" | "error";

export function AuditSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const formId = useId();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const form = e.currentTarget;
      const res = await fetch("/api/audit", {
        method: "POST",
        body: new FormData(form),
      });

      if (!res.ok) throw new Error("Request failed");

      form.reset();
      setStatus("success");
      setMessage("Request received. We’ll reply within 1–2 business days.");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again in a moment.");
    }
  }

  return (
    <section
      id="audit"
      className="px-4 pt-16 md:pt-20"
      aria-labelledby="audit-title"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <Reveal>
              <h2
                id="audit-title"
                className="text-balance font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-3xl"
              >
                Request your free technical SEO audit
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-3 max-w-xl text-pretty text-base leading-7 text-slate-700">
                Send your site and we’ll review crawlability, performance, and
                structured data. You’ll get a prioritized backlog you can ship.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <dl className="mt-6 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-black/10">
                  <dt className="text-xs font-semibold text-slate-600">
                    What we need
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-950">
                    Website + contact email
                  </dd>
                </div>
                <div className="rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-black/10">
                  <dt className="text-xs font-semibold text-slate-600">
                    What you get
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-950">
                    Impact × effort roadmap
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.04}>
            <form
              aria-describedby={`${formId}-status`}
              onSubmit={onSubmit}
              className="rounded-3xl bg-white p-6 shadow-[0_30px_120px_rgba(2,6,23,0.10)] ring-1 ring-black/10"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label
                    htmlFor={`${formId}-name`}
                    className="text-xs font-semibold text-slate-700"
                  >
                    Name
                  </label>
                  <input
                    id={`${formId}-name`}
                    name="name"
                    autoComplete="name"
                    required
                    className="focus-ring mt-2 h-11 w-full rounded-2xl bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 ring-1 ring-black/10"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label
                    htmlFor={`${formId}-email`}
                    className="text-xs font-semibold text-slate-700"
                  >
                    Email
                  </label>
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="focus-ring mt-2 h-11 w-full rounded-2xl bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 ring-1 ring-black/10"
                    placeholder="you@company.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor={`${formId}-website`}
                    className="text-xs font-semibold text-slate-700"
                  >
                    Website
                  </label>
                  <input
                    id={`${formId}-website`}
                    name="website"
                    type="url"
                    inputMode="url"
                    autoComplete="url"
                    required
                    className="focus-ring mt-2 h-11 w-full rounded-2xl bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 ring-1 ring-black/10"
                    placeholder="https://example.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor={`${formId}-notes`}
                    className="text-xs font-semibold text-slate-700"
                  >
                    Notes (optional)
                  </label>
                  <textarea
                    id={`${formId}-notes`}
                    name="notes"
                    rows={4}
                    className="focus-ring mt-2 w-full resize-none rounded-2xl bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 ring-1 ring-black/10"
                    placeholder="Anything we should know about your stack, migrations, or recent traffic changes?"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <MagneticPress
                  type="submit"
                  disabled={status === "submitting"}
                  className="focus-ring inline-flex h-11 items-center justify-center rounded-2xl bg-slate-950 px-5 text-sm font-semibold text-white shadow-[0_20px_60px_rgba(2,6,23,0.14)] transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? "Submitting…" : "Request audit"}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden={true} />
                </MagneticPress>
                <p className="text-xs text-slate-600">
                  By submitting, you agree to be contacted about your request.
                </p>
              </div>

              <p
                id={`${formId}-status`}
                role="status"
                className={[
                  "mt-4 text-sm",
                  status === "success"
                    ? "text-emerald-700"
                    : status === "error"
                      ? "text-rose-700"
                      : "text-slate-600",
                ].join(" ")}
              >
                {message || "We’ll never share your info."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}


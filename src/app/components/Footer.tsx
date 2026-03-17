"use client";

import Link from "next/link";
import { MagneticButton } from "./MagneticButton";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/10 px-4 pb-10 pt-12">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="inline-flex items-center gap-2">
              <span
                aria-hidden={true}
                className="grid h-9 w-9 place-items-center rounded-2xl bg-black/5 ring-1 ring-black/10"
              >
                <span className="font-[family-name:var(--font-heading)] text-sm font-semibold text-slate-950">
                  A
                </span>
              </span>
              <div>
                <p className="font-[family-name:var(--font-heading)] text-sm font-extrabold tracking-[-0.03em] text-slate-950">
                  Astra Technical SEO
                </p>
                <p className="text-sm text-slate-700">
                  Premium technical SEO for product-led teams.
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-6 text-slate-700">
              We help high-growth companies eliminate technical bottlenecks and
              build an SEO foundation that scales. Crawl, indexation, speed, and
              structured data—engineered end-to-end.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <MagneticButton
                href="#audit"
                className="focus-ring inline-flex h-10 items-center justify-center rounded-xl bg-slate-950 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-900"
              >
                Request a free audit
              </MagneticButton>
              <a
                href="mailto:hello@astra-seo.example"
                className="focus-ring inline-flex h-10 items-center justify-center rounded-xl bg-black/5 px-4 text-sm font-semibold text-slate-950 ring-1 ring-black/10 transition hover:bg-black/7"
              >
                hello@astra-seo.example
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wide text-slate-700">
              Services
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li>
                <Link className="hover:text-slate-950" href="#services">
                  Technical audit
                </Link>
              </li>
              <li>
                <Link className="hover:text-slate-950" href="#services">
                  Performance pulse
                </Link>
              </li>
              <li>
                <Link className="hover:text-slate-950" href="#services">
                  Information architecture
                </Link>
              </li>
              <li>
                <Link className="hover:text-slate-950" href="#services">
                  AI readiness
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wide text-slate-700">
              Company
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li>
                <Link className="hover:text-slate-950" href="#process">
                  Process
                </Link>
              </li>
              <li>
                <Link className="hover:text-slate-950" href="#audit">
                  Free audit
                </Link>
              </li>
              <li>
                <a
                  className="hover:text-slate-950"
                  href="https://developers.google.com/search/docs"
                  target="_blank"
                  rel="noreferrer"
                >
                  Google Search docs
                </a>
              </li>
              <li>
                <a
                  className="hover:text-slate-950"
                  href="https://schema.org/ProfessionalService"
                  target="_blank"
                  rel="noreferrer"
                >
                  Schema reference
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-black/10 pt-6 text-xs text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Astra Technical SEO. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}


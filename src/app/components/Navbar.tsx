"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { MagneticButton } from "./MagneticButton";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#audit", label: "Free Audit" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 80], [0, -3]);
  const opacity = useTransform(scrollY, [0, 80], [0.92, 0.98]);
  const [active, setActive] = useState<string>("#services");

  return (
    <motion.div
      style={{ y, opacity }}
      className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4"
    >
      <nav
        aria-label="Primary"
        className="glass-nav flex items-center justify-between rounded-[999px] px-4 py-2.5 md:px-5"
      >
        <Link
          href="#top"
          className="focus-ring group inline-flex items-center gap-2 rounded-xl px-2 py-1"
        >
          <span
            aria-hidden={true}
            className="relative grid h-8 w-8 place-items-center rounded-xl bg-black/5 ring-1 ring-black/10"
          >
            <span className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.18),transparent_60%)]" />
            <span className="relative font-[family-name:var(--font-heading)] text-sm font-semibold tracking-tight text-slate-950">
              A
            </span>
          </span>
          <span className="font-[family-name:var(--font-heading)] text-sm font-semibold tracking-tight text-slate-950">
            Astra Technical SEO
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setActive(l.href)}
              className="focus-ring relative rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950"
            >
              {active === l.href ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-xl bg-black/5 ring-1 ring-black/10"
                  transition={{ type: "spring", stiffness: 520, damping: 38 }}
                />
              ) : null}
              <span className="relative">{l.label}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="#audit"
            className="focus-ring inline-flex h-10 items-center justify-center rounded-[999px] bg-black/5 px-4 text-sm font-semibold text-slate-950 ring-1 ring-black/10 transition hover:bg-black/7"
          >
            Free SEO Audit
          </Link>
          <MagneticButton
            href="#audit"
            className="focus-ring hidden h-10 items-center justify-center rounded-[999px] bg-slate-950 px-4 text-sm font-semibold text-white shadow-[0_18px_60px_rgba(2,6,23,0.12)] transition hover:bg-slate-900 md:inline-flex"
          >
            Get started
          </MagneticButton>
        </div>
      </nav>
    </motion.div>
  );
}


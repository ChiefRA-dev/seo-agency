"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";

type MagneticButtonProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
  intensity?: number;
  "aria-label"?: string;
};

type MagneticPressProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
  children: React.ReactNode;
  intensity?: number;
};

export function MagneticButton({
  href,
  className,
  children,
  intensity = 14,
  ...rest
}: MagneticButtonProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function onMove(e: React.PointerEvent) {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);

    setOffset({
      x: Math.max(-intensity, Math.min(intensity, dx / 12)),
      y: Math.max(-intensity, Math.min(intensity, dy / 12)),
    });
  }

  function onLeave() {
    if (reduce) return;
    setOffset({ x: 0, y: 0 });
  }

  return (
    <Link
      ref={ref}
      href={href}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      <motion.span
        className="inline-flex items-center justify-center"
        animate={reduce ? undefined : { x: offset.x, y: offset.y }}
        transition={
          reduce ? undefined : { type: "spring", stiffness: 420, damping: 26 }
        }
      >
        {children}
      </motion.span>
    </Link>
  );
}

export function MagneticPress({
  className,
  children,
  intensity = 14,
  ...rest
}: MagneticPressProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function onMove(e: React.PointerEvent) {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);

    setOffset({
      x: Math.max(-intensity, Math.min(intensity, dx / 12)),
      y: Math.max(-intensity, Math.min(intensity, dy / 12)),
    });
  }

  function onLeave() {
    if (reduce) return;
    setOffset({ x: 0, y: 0 });
  }

  return (
    <button
      ref={ref}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      <motion.span
        className="inline-flex items-center justify-center"
        animate={reduce ? undefined : { x: offset.x, y: offset.y }}
        transition={
          reduce ? undefined : { type: "spring", stiffness: 420, damping: 26 }
        }
      >
        {children}
      </motion.span>
    </button>
  );
}


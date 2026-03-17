"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 16 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { margin: "-15% 0px -15% 0px", once: true });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={
        reduce ? false : { opacity: 0, y: y + 8, scale: 0.98, filter: "blur(10px)" }
      }
      animate={
        reduce
          ? undefined
          : isInView
            ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
            : undefined
      }
      transition={
        reduce
          ? undefined
          : { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }
      }
    >
      {children}
    </motion.div>
  );
}


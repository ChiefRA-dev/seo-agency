'use client';
import { motion } from 'framer-motion';

export const SpectralWave = () => {
  return (
    // "hidden md:block" garantează că acest sistem EXISTĂ DOAR PE DESKTOP
    <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none z-0">
      <svg
        viewBox="0 0 1440 5000" 
        className="w-full h-full opacity-90"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff0000" />
            <stop offset="20%" stopColor="#ffff00" />
            <stop offset="40%" stopColor="#00ff00" />
            <stop offset="60%" stopColor="#00ffff" />
            <stop offset="80%" stopColor="#0000ff" />
            <stop offset="100%" stopColor="#ff00ff" />
          </linearGradient>
          <filter id="neon-glow">
            <feGaussianBlur stdDeviation="60" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Desktop V8.1 Stabil - NU ATINGEM */}
        <Wave y={2100} amp={900} dur={12} delay={0} width={120} />
        <Wave y={3850} amp={900} dur={15} delay={2} width={130} />
      </svg>
    </div>
  );
};

const Wave = ({ y, amp, dur, delay, width }: { y: number; amp: number; dur: number; delay: number; width: number }) => (
  <motion.path
    d={`M-100 ${y} C 200 ${y - amp}, 500 ${y + amp}, 720 ${y} C 940 ${y - amp}, 1240 ${y + amp}, 1540 ${y}`}
    stroke="url(#rainbow-gradient)"
    strokeWidth={width}
    fill="transparent"
    filter="url(#neon-glow)"
    animate={{ 
      d: [
        `M-100 ${y} C 200 ${y - amp}, 500 ${y + amp}, 720 ${y} C 940 ${y - amp}, 1240 ${y + amp}, 1540 ${y}`,
        `M-100 ${y} C 200 ${y + amp}, 500 ${y - amp}, 720 ${y} C 940 ${y + amp}, 1240 ${y - amp}, 1540 ${y}`,
        `M-100 ${y} C 200 ${y - amp}, 500 ${y + amp}, 720 ${y} C 940 ${y - amp}, 1240 ${y + amp}, 1540 ${y}`
      ]
    }}
    transition={{ duration: dur, repeat: Infinity, ease: "linear", delay }}
  />
);
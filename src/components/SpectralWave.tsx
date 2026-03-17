'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const SpectralWave = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 1024);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <svg
        // CHIEIA REZOLVĂRII: ViewBox dinamic pentru a nu strica raportul de aspect
        viewBox={isMobile ? "0 0 1440 7000" : "0 0 1440 5000"} 
        className="w-full h-full opacity-80"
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
            <feGaussianBlur stdDeviation="45" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {isMobile ? (
          /* --- VERSIUNEA MOBIL (Sistem 7000px) --- */
          <>
            <Wave y={1300} amp={400} dur={10} delay={0} width={100} />
            <Wave y={2200} amp={400} dur={12} delay={1} width={110} />
            <Wave y={3100} amp={400} dur={14} delay={2} width={105} />
            <Wave y={4000} amp={400} dur={16} delay={3} width={115} />
            <Wave y={4900} amp={400} dur={13} delay={4} width={110} />
            <Wave y={5800} amp={400} dur={15} delay={5} width={120} />
          </>
        ) : (
          /* --- REVERT TOTAL LA DESKTOP V2.4 (Sistem 5000px) --- */
          <>
            <Wave y={2100} amp={900} dur={12} delay={0} width={120} />
            <Wave y={3850} amp={900} dur={15} delay={2} width={130} />
          </>
        )}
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
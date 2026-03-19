'use client';
import { motion } from 'framer-motion';

export const LocalWave = ({ colorDelay = 0 }: { colorDelay?: number }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-70">
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="w-full h-full scale-125"
      >
        <defs>
          <linearGradient id="local-rainbow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff0000" />
            <stop offset="25%" stopColor="#ffff00" />
            <stop offset="50%" stopColor="#00ff00" />
            <stop offset="75%" stopColor="#00ffff" />
            <stop offset="100%" stopColor="#0000ff" />
          </linearGradient>
          <filter id="local-glow">
            <feGaussianBlur stdDeviation="40" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        <motion.path
          d="M-100 500 C 200 100, 500 900, 720 500 C 940 100, 1240 900, 1540 500"
          stroke="url(#local-rainbow)"
          strokeWidth="180"
          fill="transparent"
          filter="url(#local-glow)"
          animate={{ 
            d: [
              "M-100 500 C 200 100, 500 900, 720 500 C 940 100, 1240 900, 1540 500",
              "M-100 500 C 200 900, 500 100, 720 500 C 940 900, 1240 100, 1540 500",
              "M-100 500 C 200 100, 500 900, 720 500 C 940 100, 1240 900, 1540 500"
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: colorDelay }}
        />
      </svg>
    </div>
  );
};
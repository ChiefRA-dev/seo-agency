'use client';
import { motion } from 'framer-motion';

export const SpectralWave = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <svg
        viewBox="0 0 1440 5000" 
        className="w-full h-full opacity-80" // Am scăzut opacitatea la 80% pentru a lăsa negrul să "străpungă" mai bine culorile
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="rainbow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            {/* CULORILE ORIGINALE: Pure Neon Hex Codes */}
            <stop offset="0%" stopColor="#ff0000" />   {/* Pure Red */}
            <stop offset="20%" stopColor="#ffff00" />  {/* Pure Yellow */}
            <stop offset="40%" stopColor="#00ff00" />  {/* Pure Green */}
            <stop offset="60%" stopColor="#00ffff" />  {/* Pure Cyan */}
            <stop offset="80%" stopColor="#0000ff" />  {/* Pure Blue */}
            <stop offset="100%" stopColor="#ff00ff" /> {/* Pure Magenta */}
          </linearGradient>
          <filter id="neon-glow">
            {/* Am redus blur-ul de la 60 la 45 pentru a face "miezul" frânghiei mai definit și mai luminos */}
            <feGaussianBlur stdDeviation="45" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Unda 1: Fixată la y=2100 (Perfect pentru Rândul 1) */}
        <motion.path
          d="M-100 2100 C 200 1200, 500 3000, 720 2100 C 940 1200, 1240 3000, 1540 2100"
          stroke="url(#rainbow-gradient)"
          strokeWidth="110"
          fill="transparent"
          filter="url(#neon-glow)"
          animate={{ 
            d: [
              "M-100 2100 C 200 1200, 500 3000, 720 2100 C 940 1200, 1240 3000, 1540 2100",
              "M-100 2100 C 200 3000, 500 1200, 720 2100 C 940 3000, 1240 1200, 1540 2100",
              "M-100 2100 C 200 1200, 500 3000, 720 2100 C 940 1200, 1240 3000, 1540 2100"
            ]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />

        {/* Unda 2: Fixată la y=3850 (Centrată pe Rândul 2) */}
        <motion.path
          d="M-100 3850 C 200 2950, 500 4750, 720 3850 C 940 2950, 1240 4750, 1540 3850"
          stroke="url(#rainbow-gradient)"
          strokeWidth="120"
          fill="transparent"
          filter="url(#neon-glow)"
          animate={{ 
            d: [
              "M-100 3850 C 200 2950, 500 4750, 720 3850 C 940 2950, 1240 4750, 1540 3850",
              "M-100 3850 C 200 4750, 500 2950, 720 3850 C 940 4750, 1240 2950, 1540 3850",
              "M-100 3850 C 200 2950, 500 4750, 720 3850 C 940 2950, 1240 4750, 1540 3850"
            ]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: 2 }}
        />
      </svg>
    </div>
  );
};
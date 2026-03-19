'use client';
import { motion } from 'framer-motion';

export const LocalWave = ({ colorDelay = 0 }: { colorDelay?: number }) => {
  return (
    // Boost opacitate la 90% pentru a restaura vividness-ul
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-90">
      <svg
        // ViewBox 1600x1200 pentru Goliath Spread
        viewBox="0 0 1600 1200"
        preserveAspectRatio="none"
        className="w-full h-full scale-125" // Marim putin ca sa nu se taie glow-ul
      >
        <defs>
          <linearGradient id="local-rainbow" x1="0%" y1="0%" x2="100%" y2="0%">
            {/* Restaurare Spectru Complet V8.1 */}
            <stop offset="0%" stopColor="#ff0000" />
            <stop offset="20%" stopColor="#ffff00" />
            <stop offset="40%" stopColor="#00ff00" />
            <stop offset="60%" stopColor="#00ffff" />
            <stop offset="80%" stopColor="#0000ff" />
            <stop offset="100%" stopColor="#ff00ff" />
          </linearGradient>
          <filter id="local-glow">
            {/* stdDeviation mai strâns (30) pentru a crea un core de neon vivid, nu pal */}
            <feGaussianBlur stdDeviation="30" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Un singur path neon (am șters torsadarea) */}
        <motion.path
          // Goliath Spread: Amplitudine masivă, împinsă la extreme (-50/1250)
          d="M0 600 C 300 -50, 700 1250, 900 600 C 1100 -50, 1400 1250, 1600 600"
          stroke="url(#local-rainbow)"
          strokeWidth="300" // Linie groasă pentru o culoare densă
          fill="transparent"
          filter="url(#local-glow)"
          animate={{ 
            d: [
              "M0 600 C 300 -50, 700 1250, 900 600 C 1100 -50, 1400 1250, 1600 600",
              "M0 600 C 300 1250, 700 -50, 900 600 C 1100 1250, 1400 -50, 1600 600",
              "M0 600 C 300 -50, 700 1250, 900 600 C 1100 -50, 1400 1250, 1600 600"
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: colorDelay }}
        />
      </svg>
    </div>
  );
};
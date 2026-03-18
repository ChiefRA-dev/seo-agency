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

  // Calibrare V8.1: Goliath Stretch (+30% distanță & amplitudine compensată)
  const START_Y_MOBILE = 5500; 
  const STEP_Y_MOBILE = 5200;  // 4000 * 1.3 = 5200
  const AMP_MOBILE = 1500;     // Mărită pentru a compensa scara viewBox
  const STROKE_MOBILE = 280;   // Îngroșată pentru densitate maximă de culoare

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <svg
        // ViewBox extins la 40000px pentru a suporta spațierea de tip Goliath
        viewBox={isMobile ? "0 0 1440 40000" : "0 0 1440 5000"} 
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

        {isMobile ? (
          <>
            <Wave y={START_Y_MOBILE} amp={AMP_MOBILE} dur={10} delay={0} width={STROKE_MOBILE} />
            <Wave y={START_Y_MOBILE + STEP_Y_MOBILE} amp={AMP_MOBILE} dur={12} delay={1} width={STROKE_MOBILE} />
            <Wave y={START_Y_MOBILE + STEP_Y_MOBILE * 2} amp={AMP_MOBILE} dur={14} delay={2} width={STROKE_MOBILE} />
            <Wave y={START_Y_MOBILE + STEP_Y_MOBILE * 3} amp={AMP_MOBILE} dur={16} delay={3} width={STROKE_MOBILE} />
            <Wave y={START_Y_MOBILE + STEP_Y_MOBILE * 4} amp={AMP_MOBILE} dur={13} delay={4} width={STROKE_MOBILE} />
            <Wave y={START_Y_MOBILE + STEP_Y_MOBILE * 5} amp={AMP_MOBILE} dur={15} delay={5} width={STROKE_MOBILE} />
          </>
        ) : (
          /* --- DESKTOP V2.4 (NEATINSĂ) --- */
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
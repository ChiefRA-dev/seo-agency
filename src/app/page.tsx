'use client'; 
import { SpectralWave } from "@/components/SpectralWave";
import { LocalWave } from "@/components/LocalWave";
import Image from "next/image";
import { motion } from "framer-motion"; // Necesare pentru animația de zoom
import { useState, MouseEvent, TouchEvent } from "react";

const services = [
  { id: 'audit', title: 'Technical Audit', desc: 'Engineering-grade crawl & rendering diagnostics.', img: '/assets/audit.png' },
  { id: 'ai', title: 'AI Readiness', desc: 'LLM optimization, neural indexing, and knowledge graph mapping.', img: '/assets/ai.png' },
  { id: 'performance', title: 'Performance Core', desc: 'Core Web Vitals hardening and CWV trajectory modeling.', img: '/assets/performance.png' },
  { id: 'structure', title: 'Architecture & Linking', desc: 'Scalable internal linking and semantic architecture rules.', img: '/assets/structure.png' },
  { id: 'index', title: 'Global Indexation', desc: 'Eliminating friction in global crawl budgets and neural discovery.', img: '/assets/index.png' },
  { id: 'growth', title: 'Trajectory Modeling', desc: 'Compounding growth loops derived from technical mastery.', img: '/assets/growth.png' },
];

const SpotlightCard = ({ service, index }: { service: typeof services[0], index: number }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Funcție reusable pentru calcularea coordonatelor (mouse sau touch)
  const updatePos = (clientX: number, clientY: number, target: HTMLDivElement) => {
    const rect = target.getBoundingClientRect();
    setMousePos({ x: clientX - rect.left, y: clientY - rect.top });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    updatePos(e.clientX, e.clientY, e.currentTarget);
  };

  // NOU: Logica de Touch pentru a replica spotlight-ul pe mobil
  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    // Împiedicăm scroll-ul paginii doar când interacționăm activ cu cardul
    if (e.touches.length > 0) {
      updatePos(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
      if (!isHovered) setIsHovered(true);
    }
  };

  // NOU: Calibrarea zoom-ului special pentru iconițe pe mobil (Performance vs Standard)
  const baseScale = service.id === 'performance' ? 1.1 : 1;
  const targetScale = service.id === 'performance' ? 1.2 : 1.1;

  return (
    <div 
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsHovered(true)} // Activare spotlight la atingere
      onTouchMove={handleTouchMove} // Urmărire deget
      onTouchEnd={() => setIsHovered(false)} // Dezactivare la ridicarea degetului
      onTouchCancel={() => setIsHovered(false)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      // NOU: Am adăugat `z-10 relative group` pe părinte
      className="group z-10 relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden min-h-[400px] md:min-h-[450px] flex flex-col justify-between"
    >
      {/* STRAT 0: FRANGHII-V.1.0 */}
      <div className="md:hidden absolute inset-0 z-0 pointer-events-none">
        <LocalWave colorDelay={index * 1.5} />
      </div>

      {/* STRAT 1: STICLA MATĂ (z-10) - PESTE neon */}
      <div className="absolute inset-0 z-10 bg-white/[0.03] border border-white/10 backdrop-blur-3xl pointer-events-none group-hover:bg-white/[0.06] transition-all duration-500" />

      {/* STRAT 2: SPOTLIGHT INTERACTIV AURIU (z-20) */}
      <div 
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(175px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 180, 0, 0.15), transparent 60%)`
        }}
      />

      {/* STRAT 3: TEXT (z-30) */}
      <div className="relative z-30 p-6 md:p-10 pointer-events-none">
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{service.title}</h3>
        <p className="text-gray-400 md:text-gray-300 mt-2 md:mt-4 text-sm md:text-base leading-relaxed">{service.desc}</p>
      </div>
      
      {/* STRAT 4: ICONIȚA 3D (z-40) - Acum este `motion.div` pentru zoom pe touch/hover */}
      <motion.div
        animate={isHovered ? { scale: targetScale } : { scale: baseScale }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        // Am eliminat group-hover:scale, folosim Framer Motion. Am păstrat repoziționarea în colț.
        className="absolute -bottom-16 -right-16 md:-bottom-12 md:-right-12 w-64 h-64 md:w-80 md:h-80 z-40 pointer-events-none opacity-90 group-hover:opacity-100 object-contain transition-opacity duration-700"
      >
        <Image 
          src={service.img} 
          alt={service.title} 
          width={500} 
          height={500} 
          className="object-contain"
        />
      </motion.div>
    </div>
  );
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-black overflow-x-hidden z-0">
      <SpectralWave /> {/* Neschimbat: Versiunea 8.1 Desktop */}
      
      <nav className="relative z-50 flex justify-between items-center p-4 md:p-6 max-w-7xl mx-auto">
        <div className="font-bold text-xl md:text-2xl tracking-tighter text-white">ASTRA</div>
        <div className="flex gap-4 md:gap-8 text-[10px] md:text-xs font-medium text-gray-500 items-center">
          <a href="#services" className="hover:text-white transition hidden sm:block">Services</a>
          <button className="bg-white text-black px-4 py-1.5 md:px-6 md:py-2 rounded-full text-[10px] md:text-xs font-bold hover:bg-cyan-400 transition">Get Started</button>
        </div>
      </nav>

      <section className="relative z-10 pt-10 md:pt-6 pb-12 md:pb-16 px-6 max-w-6xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl sm:text-6xl md:text-[7.5rem] font-bold tracking-tighter mb-4 mix-blend-difference leading-[0.9] md:leading-[0.8] text-white"
        >
          Design is <br /> Everything.
        </motion.h1>
        <p className="text-sm md:text-xl text-gray-400 max-w-xl mx-auto mb-8 md:mb-10 px-4">
          Technical SEO engineered for elite product teams. 
        </p>
      </section>

      {/* GRID Neschimbat: 1 col mobil, 3 col desktop */}
      <section id="services" className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 max-w-7xl mx-auto mb-20 md:mb-40">
        {services.map((s, index) => (
          <SpotlightCard key={s.id} service={s} index={index} />
        ))}
      </section>
    </main>
  );
}
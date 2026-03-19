'use client'; 
import { SpectralWave } from "@/components/SpectralWave";
import { LocalWave } from "@/components/LocalWave";
import Image from "next/image";
import { motion } from "framer-motion";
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

  return (
    <div 
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-[2rem] md:rounded-[2.5rem] overflow-hidden min-h-[400px] md:min-h-[450px] flex flex-col justify-between"
    >
      {/* STRAT 0: FRANGHII-V.1.0 (Cel mai de jos strat) */}
      <div className="md:hidden absolute inset-0 z-0 pointer-events-none">
        <LocalWave colorDelay={index * 1.5} />
      </div>

      {/* STRAT 1: STICLA MATĂ (z-10) - Acum stă PESTE neon, creând efectul de transparență */}
      <div className="absolute inset-0 z-10 bg-white/[0.03] border border-white/10 backdrop-blur-3xl pointer-events-none group-hover:bg-white/[0.06] transition-all duration-500" />

      {/* STRAT 2: SPOTLIGHT INTERACTIV (z-20) */}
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
      
      {/* STRAT 4: ICONIȚA 3D (z-40) - Împinsă la extrem în colț (-bottom-16 -right-16) */}
      <div className={`absolute -bottom-16 -right-16 md:-bottom-12 md:-right-12 w-64 h-64 md:w-80 md:h-80 z-40 pointer-events-none transition-transform duration-700 opacity-90 group-hover:opacity-100 group-hover:scale-110 ${service.id === 'performance' ? 'scale-110 group-hover:scale-[1.2]' : ''}`}>
        <Image 
          src={service.img} 
          alt={service.title} 
          width={500} 
          height={500} 
          className="object-contain"
        />
      </div>
    </div>
  );
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-black overflow-x-hidden z-0">
      <SpectralWave />
      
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

      <section id="services" className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 max-w-7xl mx-auto mb-20 md:mb-40">
        {services.map((s, index) => (
          <SpotlightCard key={s.id} service={s} index={index} />
        ))}
      </section>
    </main>
  );
}
'use client'; 
import { SpectralWave } from "@/components/SpectralWave";
import { LocalWave } from "@/components/LocalWave";
import Image from "next/image";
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

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    setMousePos({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
    setIsHovered(true);
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchEnd={() => setIsHovered(false)}
      // NOU: Am adăugat `group relative z-10` pe părinte pentru a defini contextul de stratificare chirurgical
      className="group relative z-10 bg-white/5 border border-white/10 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 overflow-hidden backdrop-blur-3xl hover:bg-white/[0.07] transition-all duration-500 min-h-[400px] md:min-h-[450px] flex flex-col justify-between"
    >
      {/* NOU: Unda locală are `-z-10` pentru a sta în fundalul boxului pe MOBIL */}
      <div className="md:hidden absolute inset-0 -z-10 opacity-90">
        <LocalWave colorDelay={index * 1.5} />
      </div>

      <div 
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(175px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 180, 0, 0.15), transparent 60%)`
        }}
      />

      {/* NOU: Am setat `z-30 relative` pe TEXT pentru a-l ridica deasupra imaginii si neonului */}
      <div className="relative z-30">
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{service.title}</h3>
        <p className="text-gray-400 md:text-gray-300 mt-2 md:mt-4 text-sm md:text-base leading-relaxed">{service.desc}</p>
      </div>
      
      {/* NOU: Imaginea are acum `relative z-20 object-contain`. mixBlendMode-ul a fost eliminat pentru a asigura densitatea solidă a assetului 3D */}
      <div className={`absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-64 h-64 md:w-80 md:h-80 relative z-20 object-contain transition-transform duration-700 opacity-90 group-hover:opacity-100 group-hover:scale-110 ${service.id === 'performance' ? 'scale-110 group-hover:scale-[1.2]' : ''}`}>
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
    <main className="relative min-h-screen bg-black overflow-hidden z-0">
      <SpectralWave /> {/* Neschimbat: Versiunea 8.1 Desktop */}
      
      <nav className="relative z-50 flex justify-between items-center p-4 md:p-6 max-w-7xl mx-auto">
        <div className="font-bold text-xl md:text-2xl tracking-tighter text-white">ASTRA</div>
        <div className="flex gap-4 md:gap-8 text-[10px] md:text-xs font-medium text-gray-500 items-center">
          <a href="#services" className="hover:text-white transition hidden sm:block">Services</a>
          <button className="bg-white text-black px-4 py-1.5 md:px-6 md:py-2 rounded-full text-[10px] md:text-xs font-bold hover:bg-cyan-400 transition">Get Started</button>
        </div>
      </nav>

      <section className="relative z-10 pt-10 md:pt-6 pb-12 md:pb-16 px-6 max-w-6xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl md:text-[7.5rem] font-bold tracking-tighter mb-4 mix-blend-difference leading-[0.9] md:leading-[0.8] text-white">
          Design is <br /> Everything.
        </h1>
        <p className="text-sm md:text-xl text-gray-400 max-w-xl mx-auto mb-8 md:mb-10 px-4">
          Technical SEO engineered for elite product teams. 
        </p>
      </section>

      {/* GRID Neschimbat din V8.1: 1 col mobil, 3 col desktop */}
      <section id="services" className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 max-w-7xl mx-auto mb-20 md:mb-40">
        {services.map((s, index) => (
          <SpotlightCard key={s.id} service={s} index={index} />
        ))}
      </section>
    </main>
  );
}
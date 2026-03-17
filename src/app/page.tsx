'use client'; 
import { Metadata } from "next";
import { SpectralWave } from "@/components/SpectralWave";
import Image from "next/image";
import { useState, MouseEvent } from "react";

const services = [
  { id: 'audit', title: 'Technical Audit', desc: 'Engineering-grade crawl & rendering diagnostics.', img: '/assets/audit.png' },
  { id: 'ai', title: 'AI Readiness', desc: 'LLM optimization, neural indexing, and knowledge graph mapping.', img: '/assets/ai.png' },
  { id: 'performance', title: 'Performance Core', desc: 'Core Web Vitals hardening and CWV trajectory modeling.', img: '/assets/performance.png' },
  { id: 'structure', title: 'Architecture & Linking', desc: 'Scalable internal linking and semantic architecture rules.', img: '/assets/structure.png' },
  { id: 'index', title: 'Global Indexation', desc: 'Eliminating friction in global crawl budgets and neural discovery.', img: '/assets/index.png' },
  { id: 'growth', title: 'Trajectory Modeling', desc: 'Compounding growth loops derived from technical mastery.', img: '/assets/growth.png' },
];

const SpotlightCard = ({ service }: { service: typeof services[0] }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white/5 border border-white/10 rounded-[2.5rem] p-10 overflow-hidden backdrop-blur-3xl hover:bg-white/[0.07] transition-all duration-500 min-h-[450px] flex flex-col justify-between"
    >
      {/* Spotlight V2.4: Radius reduced to 175px for extreme precision */}
      <div 
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(175px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 180, 0, 0.15), transparent 60%)`
        }}
      />

      <div className="relative z-20">
        <h3 className="text-3xl font-bold tracking-tight text-white">{service.title}</h3>
        <p className="text-gray-300 mt-4 text-base leading-relaxed">{service.desc}</p>
      </div>
      
      <div className={`absolute -bottom-10 -right-10 w-80 h-80 transition-transform duration-700 opacity-90 group-hover:opacity-100 group-hover:scale-110 ${service.id === 'performance' ? 'scale-110 group-hover:scale-[1.2]' : ''}`}>
        <Image 
          src={service.img} 
          alt={service.title} 
          width={500} 
          height={500} 
          className="object-contain"
          style={{ mixBlendMode: 'lighten' }} 
        />
      </div>
    </div>
  );
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden z-0">
      <SpectralWave />
      
      <nav className="relative z-50 flex justify-between items-center p-6 max-w-7xl mx-auto">
        <div className="font-bold text-2xl tracking-tighter text-white">ASTRA</div>
        <div className="hidden md:flex gap-8 text-xs font-medium text-gray-500">
          <a href="#services" className="hover:text-white transition">Services</a>
          <a href="#process" className="hover:text-white transition">Process</a>
          <button className="bg-white text-black px-6 py-2 rounded-full text-xs font-bold hover:bg-cyan-400 transition">Get Started</button>
        </div>
      </nav>

      <section className="relative z-10 pt-6 pb-16 px-6 max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-[7.5rem] font-bold tracking-tighter mb-4 mix-blend-difference leading-[0.8] text-white">
          Design is <br /> Everything.
        </h1>
        <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Technical SEO engineered for elite product teams. 
        </p>
      </section>

      <section id="services" className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 max-w-7xl mx-auto mb-40">
        {services.map((s) => (
          <SpotlightCard key={s.id} service={s} />
        ))}
      </section>
    </main>
  );
}
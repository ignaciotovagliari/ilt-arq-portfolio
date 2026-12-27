import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { IltLogo } from './IltLogo';

export function HeroCover({ onNavigateInfo }) {
  const handleExplore = () => {
    const el = document.getElementById('proyectos');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="portada"
      aria-label="Portada ILT / ΛRQ. — Ignacio Luca Tovagliari."
      className="relative w-full min-h-[100svh] flex flex-col justify-between pt-20 sm:pt-24 pb-7 sm:pb-10 px-5 sm:px-10 lg:px-14 border-b border-black/[0.08] bg-white/45 backdrop-blur-md"
    >
      {/* Franja superior a ancho completo */}
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--accent)]">
        <span>ARQUITECTURA</span>
        <span>BUENOS AIRES · AR</span>
      </div>

      {/* Centro: protagonismo absoluto del logo ocupando la pantalla con aire */}
      <div className="relative flex-1 w-full max-w-[1440px] mx-auto flex flex-col items-center justify-center py-12 sm:py-16">
        <span aria-hidden="true" className="hidden md:block absolute top-6 left-0 text-[12px] font-light text-black/20 select-none">+</span>
        <span aria-hidden="true" className="hidden md:block absolute top-6 right-0 text-[12px] font-light text-black/20 select-none">+</span>
        <span aria-hidden="true" className="hidden md:block absolute bottom-6 left-0 text-[12px] font-light text-black/20 select-none">+</span>
        <span aria-hidden="true" className="hidden md:block absolute bottom-6 right-0 text-[12px] font-light text-black/20 select-none">+</span>

        <div className="w-[235px] sm:w-[295px] lg:w-[325px]">
          <IltLogo size={null} color="#0E0E10" showName className="w-full h-auto block" />
        </div>

        <p className="mt-9 mb-0 text-[11px] sm:text-[12px] font-normal tracking-[0.24em] uppercase text-[var(--accent)] text-center">
          Proyecto &nbsp;·&nbsp; Concursos &nbsp;·&nbsp; Representación
        </p>
      </div>

      {/* Franja inferior a ancho completo */}
      <div className="w-full max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleExplore}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E0E10] text-white text-[11px] font-medium tracking-[0.12em] uppercase hover:opacity-85 transition-opacity cursor-pointer border-0 shadow-[0_10px_26px_rgba(14,14,16,0.16)]"
        >
          Ver obras
          <ArrowDown className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onNavigateInfo}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full glass-panel hover:bg-white text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--fg)] cursor-pointer transition-colors"
        >
          Currículum
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}

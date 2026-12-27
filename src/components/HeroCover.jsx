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
      className="w-full pt-[76px] sm:pt-[86px] px-3 sm:px-6 pb-4"
    >
      <div className="max-w-5xl mx-auto min-h-[calc(100svh-96px)] sm:min-h-[calc(100svh-112px)] rounded-[28px] sm:rounded-[34px] glass-panel flex flex-col justify-between overflow-hidden">
        {/* Franja superior arquitectónica */}
        <div className="px-6 sm:px-10 py-5 border-b border-black/[0.06] flex items-center justify-between text-[10px] font-medium tracking-[0.2em] uppercase text-[var(--accent)]">
          <span>ARQUITECTURA</span>
          <span>BUENOS AIRES · AR</span>
        </div>

        {/* Espacio central: protagonismo del logo sobre vidrio esmerilado */}
        <div className="relative flex-1 flex flex-col items-center justify-center px-6 sm:px-12 py-16 sm:py-20">
          <span aria-hidden="true" className="hidden sm:block absolute top-6 left-8 text-[11px] font-light text-black/20 select-none">+</span>
          <span aria-hidden="true" className="hidden sm:block absolute top-6 right-8 text-[11px] font-light text-black/20 select-none">+</span>
          <span aria-hidden="true" className="hidden sm:block absolute bottom-6 left-8 text-[11px] font-light text-black/20 select-none">+</span>
          <span aria-hidden="true" className="hidden sm:block absolute bottom-6 right-8 text-[11px] font-light text-black/20 select-none">+</span>

          <div className="w-[215px] sm:w-[260px]">
            <IltLogo size={null} color="#0E0E10" showName className="w-full h-auto block" />
          </div>

          <p className="mt-8 mb-0 text-[11px] sm:text-[12px] font-normal tracking-[0.22em] uppercase text-[var(--accent)] text-center">
            Proyecto &nbsp;·&nbsp; Concursos &nbsp;·&nbsp; Representación
          </p>
        </div>

        {/* Franja inferior */}
        <div className="px-6 sm:px-10 py-5 border-t border-black/[0.06] bg-white/40 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E0E10] text-white text-[11px] font-medium tracking-[0.12em] uppercase hover:opacity-85 transition-opacity cursor-pointer border-0 shadow-[0_8px_22px_rgba(14,14,16,0.16)]"
          >
            Ver obras
            <ArrowDown className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onNavigateInfo}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/70 hover:bg-white border border-black/[0.08] text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--fg)] cursor-pointer transition-colors"
          >
            Currículum
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

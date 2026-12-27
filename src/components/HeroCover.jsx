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
      <div className="max-w-5xl mx-auto min-h-[calc(100svh-96px)] sm:min-h-[calc(100svh-112px)] rounded-[24px] sm:rounded-[30px] bg-[var(--surface)] border border-[var(--border)] flex flex-col justify-between overflow-hidden">
        {/* Franja superior arquitectónica mínima */}
        <div className="px-6 sm:px-10 py-5 border-b border-[var(--border)] flex items-center justify-between text-[10px] font-medium tracking-[0.2em] uppercase text-[var(--accent)]">
          <span>ARQUITECTURA</span>
          <span>BUENOS AIRES · AR</span>
        </div>

        {/* Espacio central: protagonismo absoluto del logotipo ILT / ΛRQ. */}
        <div className="relative flex-1 flex flex-col items-center justify-center px-6 sm:px-12 py-16 sm:py-20">
          {/* Marcas de registro arquitectónicas muy tenues en esquinas */}
          <span aria-hidden="true" className="hidden sm:block absolute top-6 left-8 text-[11px] font-light text-black/20 select-none">+</span>
          <span aria-hidden="true" className="hidden sm:block absolute top-6 right-8 text-[11px] font-light text-black/20 select-none">+</span>
          <span aria-hidden="true" className="hidden sm:block absolute bottom-6 left-8 text-[11px] font-light text-black/20 select-none">+</span>
          <span aria-hidden="true" className="hidden sm:block absolute bottom-6 right-8 text-[11px] font-light text-black/20 select-none">+</span>

          <div className="w-[210px] sm:w-[255px]">
            <IltLogo size={null} color="#0E0E10" showName className="w-full h-auto block" />
          </div>

          <p className="mt-8 mb-0 text-[11px] sm:text-[12px] font-normal tracking-[0.22em] uppercase text-[var(--accent)] text-center">
            Proyecto &nbsp;·&nbsp; Concursos &nbsp;·&nbsp; Representación
          </p>
        </div>

        {/* Franja inferior con accesos limpios */}
        <div className="px-6 sm:px-10 py-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--fg)] text-white text-[11px] font-medium tracking-[0.12em] uppercase hover:opacity-85 transition-opacity cursor-pointer border-0"
          >
            Ver obras
            <ArrowDown className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onNavigateInfo}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--accent)] hover:text-[var(--fg)] bg-transparent border-0 p-0 cursor-pointer transition-colors"
          >
            Currículum
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { IltLogo } from './IltLogo';

const FILTER_LABELS = [
  'TODO',
  'PROYECTOS',
  'CONCURSOS',
  'URBANO',
  'EXPLORACIONES MORFOLÓGICAS',
  'RENDERS',
];

export function Header({ activeFilter, onChangeFilter, activePost, onClosePost }) {
  const handleSelectFilter = (label) => {
    onChangeFilter(label);
    if (activePost) {
      onClosePost();
    }
    setTimeout(() => {
      const el = document.getElementById('proyectos');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleInfoClick = () => {
    if (activePost) {
      onClosePost();
      setTimeout(() => {
        const el = document.getElementById('info');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 30);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#1A1A1E]">
      <div className="w-full px-4 md:px-8 min-h-12 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {/* Izquierda: monograma SVG compacto en negro */}
        <a
          href="#portada"
          onClick={(e) => {
            if (activePost) {
              e.preventDefault();
              onClosePost();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Inicio ILT ARQ"
          className="inline-flex items-center shrink-0"
        >
          <IltLogo size={22} color="#0E0E10" />
        </a>

        {/* Centro: filtros de apartados con inversión a bloque negro */}
        <nav
          aria-label="Apartados"
          className="order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center justify-start md:justify-center gap-x-2 gap-y-1"
        >
          {FILTER_LABELS.map((label) => {
            const isActive = !activePost && activeFilter === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleSelectFilter(label)}
                className={`font-medium text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 border-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#0E0E10] text-white'
                    : 'bg-transparent text-[#0E0E10] hover:bg-[#0E0E10] hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Derecha: INFO y @ILT_ARQ */}
        <div className="order-2 md:order-3 flex items-center gap-3 shrink-0">
          <a
            href="#info"
            onClick={handleInfoClick}
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#0E0E10] px-1.5 py-0.5 hover:bg-[#0E0E10] hover:text-white transition-colors duration-150"
          >
            INFO
          </a>
          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#0E0E10] px-1.5 py-0.5 hover:bg-[#0E0E10] hover:text-white transition-colors duration-150"
          >
            @ILT_ARQ
          </a>
        </div>
      </div>
    </header>
  );
}

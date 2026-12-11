import React from 'react';
import { ArrowDown } from 'lucide-react';
import { asset } from '../utils/asset';

export function HeroCover() {
  const handleScrollToWorks = () => {
    const el = document.getElementById('trabajos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="portada"
      aria-label="Portada ILT ARQ"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#1A1A1E]"
    >
      <img
        src={asset('/hero-jardin.jpg')}
        alt="Jardín de Infantes Barracas — Ignacio Luca Tovagliari"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-[#1A1A1E]/50" aria-hidden="true" />

      <div className="relative z-10 px-6 py-12 flex flex-col items-center text-center max-w-[680px]">
        <h1 className="sr-only">ILT / ARQ. — Ignacio Luca Tovagliari.</h1>

        <img
          src={asset('/logo-hero.png')}
          alt="ILT ARQ. — Ignacio Luca Tovagliari."
          className="w-52 sm:w-64 md:w-72 h-auto object-contain select-none"
          style={{
            filter: 'brightness(0) invert(1)',
          }}
        />

        <p className="mt-7 font-medium text-[11px] sm:text-xs tracking-[0.22em] uppercase text-white/90 m-0">
          Arquitectura | Proyectos
        </p>

        <button
          type="button"
          onClick={handleScrollToWorks}
          className="mt-9 border border-white bg-transparent text-white font-medium text-[11px] tracking-[0.22em] uppercase px-8 py-3.5 cursor-pointer hover:bg-white hover:text-[#1A1A1E] transition-colors duration-150 inline-flex items-center gap-2.5"
        >
          TRABAJOS
          <ArrowDown size={13} />
        </button>
      </div>
    </section>
  );
}

import React from 'react';
import { asset } from '../utils/asset';

export function HeroCover() {
  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('proyectos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="portada"
      aria-label="Portada ILT ARQ"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#1A1A1E]"
    >
      <img
        src={asset('/hero-jardin.jpg')}
        alt="Jardín de Infantes Barracas — Ignacio Luca Tovagliari"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-[#1A1A1E]/40" aria-hidden="true" />

      <div className="relative z-10 px-6 flex flex-col items-center text-center">
        <h1 className="sr-only">ILT / ARQ. — Ignacio Luca Tovagliari.</h1>

        <img
          src={asset('/logo-hero.png')}
          alt="ILT ARQ. — Ignacio Luca Tovagliari."
          className="w-52 sm:w-64 md:w-72 h-auto object-contain select-none"
          style={{
            filter: 'brightness(0) invert(1)',
          }}
        />

        <a
          href="#proyectos"
          onClick={handleScrollToProjects}
          className="mt-12 font-light text-[11px] sm:text-xs tracking-[0.25em] uppercase text-white pb-1.5 border-b border-white/80 hover:border-white hover:opacity-80 transition-opacity duration-300"
        >
          PROYECTOS
        </a>
      </div>
    </section>
  );
}

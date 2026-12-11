import React from 'react';
import { asset } from '../utils/asset';

export function HeroCover() {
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

      <div className="absolute inset-0 bg-[#1A1A1E]/35" aria-hidden="true" />

      <div className="relative z-10 px-6 flex items-center justify-center">
        <h1 className="sr-only">ILT / ARQ. — Ignacio Luca Tovagliari.</h1>
        <img
          src={asset('/logo-hero.png')}
          alt="ILT ARQ. — Ignacio Luca Tovagliari."
          className="w-52 sm:w-64 md:w-72 h-auto object-contain select-none"
          style={{
            filter: 'brightness(0) invert(1)',
          }}
        />
      </div>
    </section>
  );
}

import React from 'react';
import { IltLogo } from './IltLogo';

export function HeroCover() {
  return (
    <section
      id="portada"
      aria-label="Portada ILT ARQ"
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-[var(--bg)] border-b border-[var(--fg)] flex flex-col items-center justify-center select-none"
    >
      <h1 className="sr-only">ILT / ΛRQ. — Ignacio Luca Tovagliari.</h1>

      {/* Patrón vectorial SVG inline anclado al plano de la portada (sin Moiré y sensible a polaridad) */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 top-0 left-0 w-full h-full pointer-events-none text-[var(--fg)] opacity-[0.12]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="arch-grid"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="6" cy="6" r="0.75" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arch-grid)" />
      </svg>

      {/* Acento geométrico sólido en el borde superior izquierdo */}
      <div
        aria-hidden="true"
        className="cad-block absolute top-0 left-0 w-[6%] sm:w-[11%] h-[14%] bg-[var(--fg)]"
      />

      {/* Bloque sólido en el cuadrante inferior derecho (liberando el centro) */}
      <div
        aria-hidden="true"
        className="cad-block absolute left-[94%] sm:left-[76%] top-[84%] sm:top-[72%] right-0 bottom-0 bg-[var(--fg)]"
      />

      {/* Grilla arquitectónica asimétrica de 1px en porcentajes puros (trazado Plotter CAD) */}
      <div
        aria-hidden="true"
        className="cad-line-y absolute top-0 bottom-0 left-[6%] sm:left-[11%] w-px bg-[var(--fg)]"
      />
      <div
        aria-hidden="true"
        className="cad-line-y absolute top-0 bottom-0 left-[94%] sm:left-[76%] w-px bg-[var(--fg)]"
      />
      <div
        aria-hidden="true"
        className="cad-line-x absolute left-0 right-0 top-[14%] h-px bg-[var(--fg)]"
      />
      <div
        aria-hidden="true"
        className="cad-line-x absolute left-0 right-0 top-[84%] sm:top-[72%] h-px bg-[var(--fg)]"
      />

      {/* Bloque central de ancho fijo estable: Logo + Nombre como única pieza vectorial SVG */}
      <div className="cad-logo-reveal relative z-10 w-[215px] sm:w-[270px]">
        <IltLogo size={null} color="var(--fg)" showName className="w-full h-auto block" />
      </div>
    </section>
  );
}

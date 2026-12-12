import React from 'react';
import { IltLogo } from './IltLogo';
import { asset } from '../utils/asset';

export function HeroCover() {
  return (
    <section
      id="portada"
      aria-label="Portada ILT ARQ"
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-[var(--bg)] border-b border-[var(--fg)] flex flex-col items-center justify-center select-none"
    >
      <h1 className="sr-only">ILT / ΛRQ. — Ignacio Luca Tovagliari.</h1>

      {/* Textura halftone original anclada al plano de la portada (sin desplazamiento en zoom) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url('${asset('/hero-pattern.jpg')}')`,
          backgroundAttachment: 'scroll',
          backgroundPosition: '0 0',
          backgroundRepeat: 'repeat',
          backgroundSize: '432px 768px',
          transform: 'translateZ(0)',
          imageRendering: 'crisp-edges',
          filter: 'var(--pattern-filter)',
          opacity: 'var(--pattern-opacity)',
        }}
      />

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

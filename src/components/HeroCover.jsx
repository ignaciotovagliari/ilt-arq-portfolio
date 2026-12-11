import React, { useState } from 'react';
import { IltLogo } from './IltLogo';

export function HeroCover() {
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="portada"
      aria-label="Portada ILT ARQ"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-screen w-full overflow-hidden bg-white select-none"
    >
      <h1 className="sr-only">ILT / ARQ. — Ignacio Luca Tovagliari.</h1>

      {/* Cuadrante inferior derecho en negro sólido (#0E0E10) */}
      <div
        aria-hidden="true"
        className="absolute bg-[#0E0E10]"
        style={{
          left: '62%',
          top: '66%',
          right: 0,
          bottom: 0,
        }}
      />

      {/* Eje vertical estructural al 62% */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 w-px bg-[#1A1A1E]"
        style={{ left: '62%' }}
      />

      {/* Primer eje horizontal estructural al 28% */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 h-px bg-[#1A1A1E]"
        style={{ top: '28%' }}
      />

      {/* Segundo eje horizontal estructural al 66% */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 h-px bg-[#1A1A1E]"
        style={{ top: '66%' }}
      />

      {/* Crosshair arquitectónico sutil de 1px siguiendo el cursor (desktop) */}
      {cursor.active && (
        <>
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-0 bottom-0 w-px pointer-events-none bg-white mix-blend-difference opacity-45"
            style={{ transform: `translateX(${cursor.x}px)` }}
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-0 right-0 h-px pointer-events-none bg-white mix-blend-difference opacity-45"
            style={{ transform: `translateY(${cursor.y}px)` }}
          />
        </>
      )}

      {/* Monograma SVG vectorial en la intersección principal (62% / 66%) con inversión automática blanco/negro */}
      <div
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 mix-blend-difference pointer-events-none"
        style={{ left: '62%', top: '66%' }}
      >
        <IltLogo size={140} color="#FFFFFF" />
      </div>

      {/* Firma Ignacio Luca Tovagliari. en el plano blanco adyacente a la intersección */}
      <div
        className="absolute z-10 pr-5 md:pr-8 text-right pointer-events-none"
        style={{
          right: '38%',
          top: 'calc(66% + 86px)',
        }}
      >
        <p className="m-0 font-light text-[12px] tracking-[0.22em] text-[#0E0E10] whitespace-nowrap">
          Ignacio Luca Tovagliari.
        </p>
      </div>
    </section>
  );
}

import React from 'react';
import { IltLogo } from './IltLogo';
import { asset } from '../utils/asset';

export function HeroCover() {
  return (
    <section
      id="portada"
      aria-label="Portada ILT ARQ"
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-white border-b border-[#0E0E10] flex flex-col items-center justify-center select-none"
    >
      <h1 className="sr-only">ILT / ARQ. — Ignacio Luca Tovagliari.</h1>

      {/* Textura tipo motivo de Photoshop repetida solo en el fondo de la portada */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url('${asset('/hero-pattern.jpg')}')`,
          backgroundRepeat: 'repeat',
          backgroundPosition: 'top left',
          backgroundSize: '420px auto',
          opacity: 0.78,
        }}
      />

      {/* Acento geométrico negro sólido en el borde superior izquierdo */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-[11%] h-[14%] bg-[#0E0E10]"
      />

      {/* Bloque negro sólido en el cuadrante inferior derecho (liberando el centro) */}
      <div
        aria-hidden="true"
        className="absolute left-[76%] top-[72%] right-0 bottom-0 bg-[#0E0E10]"
      />

      {/* Grilla arquitectónica asimétrica de 1px (#0E0E10) en porcentajes puros */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[11%] w-px bg-[#0E0E10]"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[76%] w-px bg-[#0E0E10]"
      />
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-[14%] h-px bg-[#0E0E10]"
      />
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-[72%] h-px bg-[#0E0E10]"
      />

      {/* Bloque central de ancho fijo estable: Logo 100% + Nombre en Montserrat Medium borde a borde */}
      <div className="relative z-10 w-[230px] sm:w-[270px] flex flex-col items-stretch">
        <IltLogo size={null} color="#0E0E10" className="w-full h-auto block" />
        <p className="mt-3 mb-0 w-full flex justify-between items-baseline whitespace-nowrap font-medium text-[13px] sm:text-[14px] tracking-[0.08em] text-[#0E0E10] leading-none">
          <span>Ignacio</span>
          <span>Luca</span>
          <span>
            Tovagliari<span className="tracking-normal">.</span>
          </span>
        </p>
      </div>
    </section>
  );
}

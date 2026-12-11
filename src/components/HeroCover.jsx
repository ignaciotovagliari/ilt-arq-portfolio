import React from 'react';
import { IltLogo } from './IltLogo';
import { asset } from '../utils/asset';

export function HeroCover() {
  return (
    <section
      id="portada"
      aria-label="Portada ILT ARQ"
      className="relative h-screen w-full overflow-hidden bg-white border-b border-[#0E0E10] flex flex-col items-center justify-center select-none"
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
        className="absolute top-0 left-0 bg-[#0E0E10]"
        style={{ width: '11%', height: '14%' }}
      />

      {/* Bloque negro sólido en el cuadrante inferior derecho (liberando el centro) */}
      <div
        aria-hidden="true"
        className="absolute bg-[#0E0E10]"
        style={{
          left: '76%',
          top: '72%',
          right: 0,
          bottom: 0,
        }}
      />

      {/* Grilla arquitectónica asimétrica de 1px (#0E0E10) rodeando el espacio central */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 w-px bg-[#0E0E10]"
        style={{ left: '11%' }}
      />
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 w-px bg-[#0E0E10]"
        style={{ left: '76%' }}
      />
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 h-px bg-[#0E0E10]"
        style={{ top: '14%' }}
      />
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 h-px bg-[#0E0E10]"
        style={{ top: '72%' }}
      />

      {/* Bloque central: Logo íntegro y nombre con exactamente el mismo ancho de borde a borde */}
      <div className="relative z-10 inline-flex flex-col items-stretch w-fit">
        <IltLogo size={1} color="#0E0E10" className="w-full h-auto block" />
        <p className="mt-3 mb-0 whitespace-nowrap font-light text-[12px] tracking-[0.22em] text-[#0E0E10] leading-none">
          Ignacio Luca Tovagliari<span className="tracking-normal">.</span>
        </p>
      </div>
    </section>
  );
}

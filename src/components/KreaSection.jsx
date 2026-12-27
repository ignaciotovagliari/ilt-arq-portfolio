import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { asset } from '../utils/asset';

const CAPABILITIES = [
  'Impresión 3D',
  'Maquetas arquitectónicas',
  'Prototipado',
  'Diseño a medida',
];

export function KreaSection() {
  return (
    <section
      id="krea3d"
      aria-label="krea3d.estudio — Impresión 3D y Maquetas Arquitectónicas"
      className="w-full px-2.5 sm:px-5 pb-14 sm:pb-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[36px] krea-ambient text-white border border-white/10 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
        <div className="p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          {/* Izquierda: Identidad Krea3D + copy + píldoras */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] uppercase text-white/60 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#E6562B]" />
              <span>[03] EMPRENDIMIENTO · FABRICACIÓN DIGITAL</span>
            </div>

            <div className="flex items-center gap-4 sm:gap-5">
              <img
                src={asset('/krea3d-logo.png')}
                alt="krea3d.estudio"
                loading="lazy"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover block shrink-0 border border-white/15 shadow-[0_12px_30px_rgba(230,86,43,0.28)]"
              />
              <div>
                <h2 className="m-0 text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold tracking-[-0.03em] leading-none text-white lowercase">
                  krea3d.estudio
                </h2>
                <p className="mt-2 mb-0 text-[13px] sm:text-[15px] font-light text-white/75 leading-relaxed">
                  Impresión 3D, prototipado y maquetas arquitectónicas a partir de tu diseño, plano
                  o archivo 3D.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {CAPABILITIES.map((cap) => (
                <span
                  key={cap}
                  className="px-3 py-1.5 rounded-full bg-white/[0.07] border border-white/10 text-[10px] font-medium tracking-[0.12em] uppercase text-white/80"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>

          {/* Derecha: CTAs estilo Krea 3D Estudio */}
          <div className="flex flex-wrap lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <a
              href="https://krea3destudio.github.io/CATALOGO-KREA/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E6562B] hover:bg-[#f06338] text-white font-semibold text-[12px] tracking-[0.1em] uppercase transition-all duration-200 shadow-[0_12px_30px_rgba(230,86,43,0.35)] whitespace-nowrap"
            >
              Ver catálogo
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="https://www.instagram.com/krea3d.estudio/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/15 font-medium text-[12px] tracking-[0.1em] uppercase backdrop-blur-md transition-colors duration-200 whitespace-nowrap"
            >
              @krea3d.estudio
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

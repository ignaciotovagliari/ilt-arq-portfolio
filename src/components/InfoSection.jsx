import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { IltLogo } from './IltLogo';

export function InfoSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="info"
      className="w-full px-2.5 sm:px-5 pt-2 pb-3 sm:pb-5"
    >
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[36px] bg-[#0A0A0D] text-white border border-white/10 px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-3 mb-5">
              <IltLogo size={28} color="#FFFFFF" />
              <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/60">
                ILT / ΛRQ. · BUENOS AIRES
              </span>
            </div>

            <h2 className="m-0 text-[clamp(1.8rem,4.4vw,3.6rem)] font-light tracking-[-0.03em] leading-[1.05] text-white max-w-2xl">
              Ignacio Luca <strong className="font-bold">Tovagliari.</strong>
            </h2>
            <p className="mt-3 mb-0 text-[13px] sm:text-[14px] font-light text-white/60 max-w-lg leading-relaxed">
              Maestro Mayor de Obras · Estudiante de Arquitectura (FADU - UBA). Proyectos,
              documentación ejecutiva y visualización 3D.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="mailto:ignaciotovagliari@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#0A0A0D] font-semibold text-[11px] tracking-[0.08em] hover:bg-white/90 transition-colors"
            >
              ignaciotovagliari@gmail.com
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.instagram.com/ilt_arq/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white border border-white/12 font-medium text-[11px] tracking-[0.12em] uppercase transition-colors"
            >
              @ILT_ARQ
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] font-medium tracking-[0.18em] uppercase text-white/45">
          <span>© {new Date().getFullYear()} ILT / ΛRQ. — TODOS LOS DERECHOS RESERVADOS</span>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.15] text-white/80 hover:text-white border border-white/10 transition-colors cursor-pointer"
          >
            VOLVER ARRIBA
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

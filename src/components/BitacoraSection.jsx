import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

export function BitacoraSection({ highlights, onOpenStory }) {
  const scrollerRef = useRef(null);

  if (!highlights || highlights.length === 0) {
    return null;
  }

  const scrollByCards = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="bitacora"
      aria-label="Bitácora — Archivo de Proceso"
      className="w-full px-2.5 sm:px-5 pb-8 sm:pb-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[36px] obsidian-ambient text-white border border-white/10 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
        {/* Cabecera */}
        <div className="px-5 sm:px-10 pt-10 sm:pt-14 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] uppercase text-white/55 mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E6562B]" />
              [02] BITÁCORA · ARCHIVO DE PROCESO
            </span>
            <h2 className="m-0 text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              Historias destacadas
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[10px] font-medium tracking-[0.16em] uppercase text-white/45 mr-2 tabular-nums">
              {highlights.length} COLECCIONES
            </span>
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Desplazar bitácora a la izquierda"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/12 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              aria-label="Desplazar bitácora a la derecha"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/12 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carrusel horizontal de stories redondeadas */}
        <div
          ref={scrollerRef}
          className="px-5 sm:px-10 pb-10 sm:pb-14 overflow-x-auto no-scrollbar"
        >
          <div className="flex items-stretch gap-3.5 sm:gap-4 w-max">
            {highlights.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenStory(item)}
                className="group relative w-[154px] sm:w-[184px] aspect-[4/5] shrink-0 rounded-2xl overflow-hidden bg-[#141418] border border-white/12 hover:border-white/35 p-0 text-left cursor-pointer transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={item.coverUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center block grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />

                {/* Velo inferior para lectura impecable */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                />

                {/* Badge play arriba derecha */}
                <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#E6562B] group-hover:border-[#E6562B] transition-colors duration-200">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>

                {/* Título y cantidad */}
                <div className="absolute inset-x-3 bottom-3">
                  <span className="block text-[9px] font-medium tracking-[0.16em] uppercase text-white/60 tabular-nums mb-0.5">
                    {item.slides?.length || 1} ITEMS
                  </span>
                  <span className="block font-semibold text-[11px] tracking-[0.1em] uppercase text-white leading-snug line-clamp-2">
                    {item.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

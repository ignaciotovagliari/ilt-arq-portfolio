import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ESSAY_FILTERS } from '../data/essays';

export function EssaysSection({ essays, onSelectEssay }) {
  const [filter, setFilter] = useState('todos');

  const filtered = useMemo(() => {
    if (filter === 'todos') return essays;
    return essays.filter((item) => item.type === filter);
  }, [essays, filter]);

  return (
    <section id="bitacora" className="py-16 sm:py-20 border-b border-[#D8D8DC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#222228]">
          <div>
            <span className="tech-label text-[#6E6E77]">02 / Bitácora IG · @ilt_arq</span>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#222228] mt-2 m-0">
              Obras y Arquitectos
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <p className="font-normal text-sm text-[#6E6E77] max-w-[46ch] sm:text-right m-0">
              Explicaciones de obras históricas y lecturas sobre referentes publicadas en la
              bitácora editorial de Instagram.
            </p>
            <a
              href="https://www.instagram.com/ilt_arq/"
              target="_blank"
              rel="noreferrer"
              className="tech-label text-[#222228] inline-flex items-center gap-1 border-b border-[#222228] pb-0.5 hover:opacity-70 transition-opacity"
            >
              Ver perfil @ilt_arq <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-[#D8D8DC] mb-8 bg-white/90 px-4 border-x border-[#D8D8DC]">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar bitácora">
            {ESSAY_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`tech-label px-3.5 py-2 border cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#222228] text-white border-[#222228]'
                      : 'bg-white text-[#222228] border-[#D8D8DC] hover:border-[#222228]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <span className="tech-label text-[#6E6E77]">
            {String(filtered.length).padStart(2, '0')} Entradas
          </span>
        </div>

        {/* Grilla de fichas editoriales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((essay) => (
            <article
              key={essay.id}
              onClick={() => onSelectEssay(essay)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectEssay(essay);
                }
              }}
              className="sheet-surface p-6 sm:p-7 flex flex-col justify-between gap-5 cursor-pointer hover:border-[#222228] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between pb-3.5 border-b border-[#D8D8DC]">
                  <span className="tech-label text-[#222228]">
                    {essay.series} · {essay.number}
                  </span>
                  <span className="tech-label text-[#6E6E77]">{essay.year}</span>
                </div>

                <h3 className="font-semibold text-xl text-[#222228] mt-5 mb-2 leading-snug">
                  {essay.title}
                </h3>

                <p className="font-light tracking-[0.04em] text-[13.5px] text-[#6E6E77] m-0">
                  {essay.lead}
                </p>

                <blockquote className="mt-4 pl-4 border-l-2 border-[#222228] text-[13.5px] font-normal text-[#222228] leading-relaxed m-0">
                  {essay.quote}
                </blockquote>

                <p className="mt-4 text-[13px] font-normal text-[#6E6E77] leading-relaxed m-0">
                  {essay.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D8D8DC] flex items-center justify-between">
                <span className="tech-label text-[#6E6E77]">{essay.location}</span>
                <span className="tech-label text-[#222228] inline-flex items-center gap-1">
                  Leer nota <ArrowUpRight size={13} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

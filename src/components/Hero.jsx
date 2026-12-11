import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export function Hero({ featuredProject, onSelectProject, totalProjects, totalEssays }) {
  const paddedProjects = String(totalProjects).padStart(2, '0');
  const paddedEssays = String(totalEssays).padStart(2, '0');

  return (
    <section id="inicio" className="py-12 sm:py-16 lg:py-20 border-b border-[#D8D8DC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
        {/* Columna izquierda: Identidad editorial */}
        <div className="lg:col-span-6 sheet-surface-translucent p-7 sm:p-10 flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[#D8D8DC] pb-4">
            <span className="tech-label text-[#6E6E77]">Archivo de Arquitectura · AR</span>
            <span className="tech-label text-[#222228]">ILT / ARQ.</span>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-bold text-3xl sm:text-5xl tracking-[-0.025em] leading-[1.05] text-[#222228] m-0">
              Archivo Técnico
              <br />y Proyectual.
            </h1>
            <p className="font-light tracking-[0.2em] text-xs sm:text-sm uppercase text-[#6E6E77] m-0">
              Ignacio Luca Tovagliari.
            </p>
          </div>

          <p className="font-normal text-[14.5px] leading-[1.7] text-[#222228]/85 m-0 max-w-[52ch]">
            Maestro Mayor de Obras y estudiante de Arquitectura en <strong>FADU UBA</strong>.
            Documentación ordenada de proyectos, remodelaciones, renders, exploraciones morfológicas
            y bitácora de obras y arquitectos.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#archivo"
              className="tech-label inline-flex items-center gap-2 bg-[#222228] text-white border border-[#222228] px-5 py-3 hover:bg-white hover:text-[#222228] transition-colors"
            >
              Explorar Archivo
              <ArrowDownRight size={14} />
            </a>
            <a
              href="#bitacora"
              className="tech-label inline-flex items-center gap-2 bg-white text-[#222228] border border-[#222228] px-5 py-3 hover:bg-[#222228] hover:text-white transition-colors"
            >
              Bitácora IG
            </a>
          </div>

          {/* Faja de datos tabulares */}
          <div className="grid grid-cols-3 border-t border-[#D8D8DC] pt-5 gap-4">
            <div>
              <div className="tech-label text-[#6E6E77]">Formación</div>
              <div className="text-xs sm:text-[13px] font-medium text-[#222228] mt-1 tech-value">
                MMO · FADU UBA
              </div>
            </div>
            <div className="border-l border-[#D8D8DC] pl-4">
              <div className="tech-label text-[#6E6E77]">Registro</div>
              <div className="text-xs sm:text-[13px] font-medium text-[#222228] mt-1 tech-value">
                {paddedProjects} Obras / {paddedEssays} Notas
              </div>
            </div>
            <div className="border-l border-[#D8D8DC] pl-4">
              <div className="tech-label text-[#6E6E77]">Distinción</div>
              <div className="text-xs sm:text-[13px] font-medium text-[#222228] mt-1 tech-value">
                1° Premio INET 2024
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha: Lámina destacada */}
        {featuredProject && (
          <article
            onClick={() => onSelectProject(featuredProject)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(featuredProject);
              }
            }}
            className="lg:col-span-6 sheet-surface p-3.5 sm:p-4 cursor-pointer group hover:border-[#222228] transition-colors"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#D8D8DC] mb-3">
              <span className="tech-label text-[#6E6E77]">
                Lámina Destacada · {featuredProject.code}
              </span>
              <span className="tech-label text-[#222228] inline-flex items-center gap-1">
                {featuredProject.year}
                <ArrowUpRight size={13} />
              </span>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F4F6] border border-[#D8D8DC]">
              <img
                src={featuredProject.image}
                alt={featuredProject.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="pt-3.5 flex items-baseline justify-between gap-4">
              <div>
                <h2 className="font-semibold text-base sm:text-lg text-[#222228] m-0">
                  {featuredProject.title}
                </h2>
                <p className="text-xs text-[#6E6E77] font-normal mt-0.5 m-0">
                  {featuredProject.subtitle}
                </p>
              </div>
              <span className="tech-label text-[#6E6E77] shrink-0">
                {featuredProject.categoryLabel}
              </span>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

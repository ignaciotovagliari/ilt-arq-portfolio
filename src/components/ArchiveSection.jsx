import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARCHIVE_CATEGORIES } from '../data/projects';

export function ArchiveSection({ projects, viewMode, onChangeViewMode, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('todos');

  const counts = useMemo(() => {
    const map = { todos: projects.length };
    for (const p of projects) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === 'todos') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="archivo" className="py-16 sm:py-20 border-b border-[#D8D8DC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado de sección */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#222228]">
          <div>
            <span className="tech-label text-[#6E6E77]">01 / Catálogo Documental</span>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#222228] mt-2 m-0">
              Archivo de Obras
            </h2>
          </div>
          <p className="font-normal text-sm text-[#6E6E77] max-w-[48ch] m-0">
            Proyectos académicos y profesionales, remodelaciones interiores, visualizaciones 3D y
            estudios morfológicos ordenados por código y tipología.
          </p>
        </div>

        {/* Barra de filtros + estado de vista */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-b border-[#D8D8DC] mb-8 bg-white/90 px-4 border-x border-[#D8D8DC]">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Categorías del archivo">
            {ARCHIVE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = String(counts[cat.id] || 0).padStart(2, '0');
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`tech-label px-3.5 py-2 border cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#222228] text-white border-[#222228]'
                      : 'bg-white text-[#222228] border-[#D8D8DC] hover:border-[#222228]'
                  }`}
                >
                  {cat.label} <span className="opacity-70 ml-1">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center border border-[#222228] bg-white">
            <button
              type="button"
              onClick={() => onChangeViewMode('index')}
              className={`tech-label px-3 py-1.5 cursor-pointer ${
                viewMode === 'index' ? 'bg-[#222228] text-white' : 'bg-white text-[#222228]'
              }`}
            >
              ÍNDICE
            </button>
            <span className="w-px self-stretch bg-[#222228]" />
            <button
              type="button"
              onClick={() => onChangeViewMode('grid')}
              className={`tech-label px-3 py-1.5 cursor-pointer ${
                viewMode === 'grid' ? 'bg-[#222228] text-white' : 'bg-white text-[#222228]'
              }`}
            >
              GRILLA
            </button>
          </div>
        </div>

        {/* Vista ÍNDICE (Tabla suiza técnica) */}
        {viewMode === 'index' ? (
          <div className="sheet-surface overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#222228] bg-white">
                  <th className="tech-label text-[#6E6E77] py-3.5 px-4 w-[96px]">Código</th>
                  <th className="tech-label text-[#6E6E77] py-3.5 px-4">Obra / Estudio</th>
                  <th className="tech-label text-[#6E6E77] py-3.5 px-4 hidden sm:table-cell">
                    Categoría
                  </th>
                  <th className="tech-label text-[#6E6E77] py-3.5 px-4 hidden lg:table-cell">
                    Ubicación
                  </th>
                  <th className="tech-label text-[#6E6E77] py-3.5 px-4 hidden md:table-cell">
                    Escala
                  </th>
                  <th className="tech-label text-[#6E6E77] py-3.5 px-4 text-right w-[80px]">
                    Año
                  </th>
                  <th className="py-3.5 px-4 w-[44px]" aria-label="Abrir" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((project) => (
                  <tr
                    key={project.id}
                    tabIndex={0}
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className="border-b border-[#D8D8DC] last:border-b-0 cursor-pointer transition-colors hover:bg-[#222228] hover:text-white group"
                  >
                    <td className="tech-label py-4 px-4 text-[#6E6E77] group-hover:text-white/75">
                      {project.code}
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-semibold text-[14px] leading-snug">{project.title}</div>
                      <div className="text-xs text-[#6E6E77] group-hover:text-white/75 font-normal mt-0.5">
                        {project.subtitle}
                      </div>
                    </td>
                    <td className="tech-label py-4 px-4 hidden sm:table-cell text-[#222228] group-hover:text-white">
                      {project.categoryLabel}
                    </td>
                    <td className="text-[13px] py-4 px-4 hidden lg:table-cell text-[#6E6E77] group-hover:text-white/80">
                      {project.location}
                    </td>
                    <td className="tech-label py-4 px-4 hidden md:table-cell text-[#6E6E77] group-hover:text-white/75">
                      {project.scale}
                    </td>
                    <td className="tech-label py-4 px-4 text-right text-[#222228] group-hover:text-white">
                      {project.year}
                    </td>
                    <td className="py-4 px-4 text-right text-[#6E6E77] group-hover:text-white">
                      <ArrowUpRight size={15} className="inline" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Vista GRILLA (Tarjetas ortogonales sin sombras) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="sheet-surface flex flex-col cursor-pointer group hover:border-[#222228] transition-colors"
              >
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#D8D8DC]">
                  <span className="tech-label text-[#222228]">{project.code}</span>
                  <span className="tech-label text-[#6E6E77]">
                    {project.categoryLabel} · {project.year}
                  </span>
                </div>

                <div className="aspect-[4/3] overflow-hidden bg-[#F4F4F6] border-b border-[#D8D8DC]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-4 flex flex-col justify-between flex-1 gap-3">
                  <div>
                    <h3 className="font-semibold text-[15px] text-[#222228] leading-snug m-0">
                      {project.title}
                    </h3>
                    <p className="font-normal text-xs text-[#6E6E77] leading-relaxed mt-1.5 m-0">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D8D8DC] flex items-center justify-between">
                    <span className="tech-label text-[#6E6E77]">{project.location}</span>
                    <span className="tech-label text-[#222228] inline-flex items-center gap-1">
                      Ficha <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

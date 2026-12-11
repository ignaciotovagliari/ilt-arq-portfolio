import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';

export function ArchiveSection({ projects, viewMode, onChangeViewMode, onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedStatus, setSelectedStatus] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Estado de miniatura flotante para la vista Índice (desktop)
  const [hoveredProject, setHoveredProject] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['Todas', ...unique];
  }, [projects]);

  const statuses = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.status)));
    return ['Todos', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchCategory = selectedCategory === 'Todas' || project.category === selectedCategory;
      const matchStatus = selectedStatus === 'Todos' || project.status === selectedStatus;
      const matchQuery =
        !q ||
        project.id.toLowerCase().includes(q) ||
        project.title.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchCategory && matchStatus && matchQuery;
    });
  }, [projects, selectedCategory, selectedStatus, searchQuery]);

  const handleRowMouseMove = (e, project) => {
    const previewW = 228;
    const previewH = 260;
    const margin = 24;
    const nextX =
      e.clientX + margin + previewW > window.innerWidth
        ? e.clientX - previewW - margin
        : e.clientX + margin;
    const nextY = Math.max(
      84,
      Math.min(e.clientY - previewH / 2, window.innerHeight - previewH - 16)
    );
    setCursorPos({ x: nextX, y: nextY });
    setHoveredProject(project);
  };

  const resetFilters = () => {
    setSelectedCategory('Todas');
    setSelectedStatus('Todos');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'Todas' || selectedStatus !== 'Todos' || searchQuery.trim() !== '';

  return (
    <section id="archivo" className="py-12 sm:py-16 lg:py-20 border-b border-[#D8D8DC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Cabecera del Archivo sobre superficie blanca limpia */}
        <div className="bg-white border border-[#D8D8DC] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-[#222228]">
          <div>
            <span className="tech-label text-[#6E6E77]">
              01 / Archivo de Arquitectura · {String(projects.length).padStart(2, '0')} Registros
            </span>
            <h1 className="font-bold text-3xl sm:text-5xl tracking-[-0.025em] leading-[1.06] text-[#222228] mt-2.5 m-0">
              Archivo de Obras
            </h1>
            <p className="brand-signature text-[11px] sm:text-xs text-[#6E6E77] mt-2.5 m-0">
              Ignacio Luca Tovagliari. · MMO · FADU UBA
            </p>
          </div>

          <p className="font-normal text-[13.5px] leading-[1.7] text-[#6E6E77] max-w-[46ch] m-0">
            Dossier técnico de proyectos, concursos, vivienda, equipamiento urbano y exploraciones
            morfológicas desarrollados en Buenos Aires.
          </p>
        </div>

        {/* Barra de filtros: Categoría, Estado y Búsqueda */}
        <div className="bg-white border-x border-b border-[#D8D8DC] p-4 sm:p-5 mb-8 flex flex-col gap-4">
          {/* Fila superior: Categorías + contador */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filtrar por categoría"
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat)}
                    className={`tech-label px-3 py-2 border cursor-pointer transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#222228] text-white border-[#222228]'
                        : 'bg-white text-[#222228] border-[#D8D8DC] hover:bg-[#222228] hover:text-white hover:border-[#222228]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <span className="tech-label text-[#6E6E77]">
              Mostrando {String(filtered.length).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>
          </div>

          {/* Fila inferior: Estado + Búsqueda + selector móvil/rápido */}
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr_auto] gap-3 pt-3 border-t border-[#D8D8DC]">
            <div className="flex flex-col gap-1">
              <label htmlFor="status-filter" className="tech-label text-[#6E6E77]">
                Estado
              </label>
              <select
                id="status-filter"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full border border-[#D8D8DC] bg-white px-3 py-2 text-xs font-medium text-[#222228] focus:outline-none focus:border-[#222228]"
              >
                {statuses.map((st) => (
                  <option key={st} value={st}>
                    {st === 'Todos' ? 'Todos los estados' : st}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="archive-search" className="tech-label text-[#6E6E77]">
                Búsqueda
              </label>
              <div className="relative flex items-center">
                <Search
                  size={14}
                  className="absolute left-3 text-[#6E6E77] pointer-events-none"
                />
                <input
                  id="archive-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Código (ARQ-01), proyecto, ubicación, material o software..."
                  className="w-full border border-[#D8D8DC] bg-white pl-9 pr-9 py-2 text-xs text-[#222228] placeholder:text-[#6E6E77]/70 focus:outline-none focus:border-[#222228]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Limpiar búsqueda"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-[#6E6E77] hover:text-[#222228] cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-end gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="tech-label border border-[#222228] px-3 py-2 text-[#222228] hover:bg-[#222228] hover:text-white transition-colors duration-150 cursor-pointer h-[34px]"
                >
                  Limpiar
                </button>
              )}
              <div className="inline-flex border border-[#222228] h-[34px]">
                <button
                  type="button"
                  onClick={() => onChangeViewMode('index')}
                  className={`tech-label px-3 cursor-pointer transition-colors duration-150 ${
                    viewMode === 'index'
                      ? 'bg-[#222228] text-white'
                      : 'bg-white text-[#222228] hover:bg-[#222228] hover:text-white'
                  }`}
                >
                  ÍNDICE
                </button>
                <span className="w-px self-stretch bg-[#222228]" />
                <button
                  type="button"
                  onClick={() => onChangeViewMode('grid')}
                  className={`tech-label px-3 cursor-pointer transition-colors duration-150 ${
                    viewMode === 'grid'
                      ? 'bg-[#222228] text-white'
                      : 'bg-white text-[#222228] hover:bg-[#222228] hover:text-white'
                  }`}
                >
                  GRILLA
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Estado vacío */}
        {filtered.length === 0 ? (
          <div className="sheet-surface p-10 text-center">
            <p className="tech-label text-[#6E6E77] m-0">
              No se encontraron obras para los filtros seleccionados.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="tech-label mt-4 bg-[#222228] text-white border border-[#222228] px-4 py-2.5 cursor-pointer hover:bg-white hover:text-[#222228] transition-colors duration-150"
            >
              Restablecer filtros
            </button>
          </div>
        ) : viewMode === 'index' ? (
          /* ================= VISTA ÍNDICE (TABLA TÉCNICA + MINIATURA FLOTANTE) ================= */
          <div
            className="sheet-surface"
            onMouseLeave={() => setHoveredProject(null)}
          >
            {/* Encabezado Desktop */}
            <div className="hidden md:grid md:grid-cols-[100px_minmax(0,1.8fr)_165px_175px_78px_36px] items-center gap-4 px-5 py-3.5 border-b border-[#222228] bg-white">
              <span className="tech-label text-[#6E6E77]">Código</span>
              <span className="tech-label text-[#6E6E77]">Proyecto</span>
              <span className="tech-label text-[#6E6E77]">Categoría</span>
              <span className="tech-label text-[#6E6E77]">Ubicación</span>
              <span className="tech-label text-[#6E6E77] text-right">Año</span>
              <span aria-hidden="true" />
            </div>

            {/* Filas */}
            <div>
              {filtered.map((project) => (
                <div
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject(project)}
                  onMouseEnter={(e) => handleRowMouseMove(e, project)}
                  onMouseMove={(e) => handleRowMouseMove(e, project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="border-b border-[#D8D8DC] last:border-b-0 px-4 sm:px-5 py-4 cursor-pointer transition-colors duration-150 hover:bg-[#222228] hover:text-white group"
                >
                  {/* Desktop: 5 columnas técnicas + flecha */}
                  <div className="hidden md:grid md:grid-cols-[100px_minmax(0,1.8fr)_165px_175px_78px_36px] items-center gap-4">
                    <span className="tech-label text-[#6E6E77] group-hover:text-white/75">
                      {project.id}
                    </span>
                    <div className="min-w-0">
                      <span className="font-semibold text-[14px] block truncate">
                        {project.title}
                      </span>
                    </div>
                    <span className="tech-label text-[#222228] group-hover:text-white">
                      {project.category}
                    </span>
                    <span className="text-[13px] text-[#6E6E77] group-hover:text-white/80 truncate">
                      {project.location}
                    </span>
                    <span className="tech-label text-right text-[#222228] group-hover:text-white">
                      {project.year}
                    </span>
                    <span className="flex justify-end text-[#6E6E77] group-hover:text-white">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  {/* Mobile: apilado limpio sin scroll horizontal */}
                  <div className="md:hidden flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="tech-label text-[#6E6E77] group-hover:text-white/75">
                        {project.id} · {project.category}
                      </span>
                      <span className="tech-label text-[#222228] group-hover:text-white">
                        {project.year}
                      </span>
                    </div>
                    <div className="font-semibold text-[15px] leading-snug">{project.title}</div>
                    <div className="flex items-center justify-between text-xs text-[#6E6E77] group-hover:text-white/80">
                      <span>{project.location}</span>
                      <span className="tech-label inline-flex items-center gap-1 text-[#222228] group-hover:text-white">
                        Dossier <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Miniatura flotante en desktop */}
            {hoveredProject && (
              <div
                aria-hidden="true"
                style={{
                  left: `${cursorPos.x}px`,
                  top: `${cursorPos.y}px`,
                }}
                className="hidden lg:block fixed z-50 pointer-events-none w-[228px] bg-white border border-[#222228] p-2"
              >
                <div className="aspect-square overflow-hidden bg-[#F4F4F6]">
                  <img
                    src={hoveredProject.coverImage}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-2 flex items-center justify-between gap-2">
                  <span className="tech-label text-[#222228]">{hoveredProject.id}</span>
                  <span className="tech-label text-[#6E6E77]">{hoveredProject.area}</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ================= VISTA GRILLA (3 COLUMNAS, CUADRADA SIN BORDES) ================= */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {filtered.map((project) => (
              <article
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="cursor-pointer group flex flex-col"
              >
                {/* Imagen cuadrada sin bordes */}
                <div className="aspect-square w-full overflow-hidden bg-[#F4F4F6]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Pie técnico debajo: id, título y año en Montserrat Medium */}
                <div className="pt-3 bg-white px-3 pb-3 border-x border-b border-[#D8D8DC] group-hover:border-[#222228] transition-colors duration-150">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tech-label text-[#6E6E77] group-hover:text-[#222228] transition-colors duration-150">
                      {project.id}
                    </span>
                    <span className="tech-label text-[#6E6E77]">{project.year}</span>
                  </div>
                  <h2 className="font-medium text-[14.5px] text-[#222228] mt-1 m-0 leading-snug">
                    {project.title}
                  </h2>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

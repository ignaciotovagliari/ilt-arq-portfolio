import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';

const ARCHIVE_SECTIONS = [
  { num: '01', key: 'PROYECTOS', anchor: 'proyectos' },
  { num: '02', key: 'CONCURSOS', anchor: 'concursos' },
  { num: '03', key: 'INTERVENCIONES URBANAS', anchor: 'intervenciones-urbanas' },
  { num: '04', key: 'CORTES Y DETALLES CONSTRUCTIVOS', anchor: 'cortes-detalles' },
  { num: '05', key: 'COLABORACIONES', anchor: 'colaboraciones', isCollabSection: true },
];

export function ArchiveSection({ projects, viewMode, onChangeViewMode, onSelectProject }) {
  const [selectedSection, setSelectedSection] = useState('TODOS');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const searchFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) => {
      const collabStr = (p.collaborators || []).join(' ').toLowerCase();
      return (
        p.id.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.section.toLowerCase().includes(q) ||
        (p.course || '').toLowerCase().includes(q) ||
        (p.program || '').toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        collabStr.includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, searchQuery]);

  const sectionsWithItems = useMemo(() => {
    const targetSections =
      selectedSection === 'TODOS'
        ? ARCHIVE_SECTIONS
        : ARCHIVE_SECTIONS.filter((s) => s.key === selectedSection);

    return targetSections
      .map((sec) => {
        const items = sec.isCollabSection
          ? searchFiltered.filter((p) => p.isCollaboration)
          : searchFiltered.filter((p) => p.section === sec.key);
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [searchFiltered, selectedSection]);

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
    setSelectedSection('TODOS');
    setSearchQuery('');
  };

  const hasFilters = selectedSection !== 'TODOS' || searchQuery.trim() !== '';

  return (
    <section
      id="archivo"
      className="py-14 sm:py-20 border-b border-[#CCCCCC]"
      onMouseLeave={() => setHoveredProject(null)}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Cabecera general del Archivo */}
        <div className="bg-[#F7F7F7] border border-[#CCCCCC] border-b-[#1A1A1E] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="tech-label text-[#66666A]">
              Archivo Académico y Concursos · {String(projects.length).padStart(2, '0')} Proyectos
            </span>
            <h2 className="font-bold text-3xl sm:text-5xl tracking-[-0.025em] leading-[1.06] text-[#1A1A1E] mt-2 m-0">
              Archivo de Arquitectura
            </h2>
            <p className="brand-signature text-[11px] sm:text-xs text-[#66666A] mt-2 m-0">
              Ignacio Luca Tovagliari. · Estudiante de Arquitectura FADU UBA · MMO
            </p>
          </div>
          <p className="font-normal text-[13.5px] leading-[1.7] text-[#66666A] max-w-[46ch] m-0">
            Registro técnico de proyectos de taller, concursos, intervenciones urbanas, cortes,
            detalles y trabajos en equipo publicados en <strong>@ILT_ARQ</strong>.
          </p>
        </div>

        {/* Barra de filtros por apartado + búsqueda */}
        <div className="bg-[#F7F7F7] border-x border-b border-[#CCCCCC] p-4 sm:p-5 mb-12 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filtrar por apartado">
            <button
              type="button"
              role="tab"
              aria-selected={selectedSection === 'TODOS'}
              onClick={() => setSelectedSection('TODOS')}
              className={`tech-label px-3 py-2 border cursor-pointer transition-colors duration-150 ${
                selectedSection === 'TODOS'
                  ? 'bg-[#1A1A1E] text-white border-[#1A1A1E]'
                  : 'bg-white text-[#1A1A1E] border-[#CCCCCC] hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E]'
              }`}
            >
              Todos los apartados
            </button>

            {ARCHIVE_SECTIONS.map((sec) => {
              const isActive = selectedSection === sec.key;
              return (
                <button
                  key={sec.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSection(sec.key)}
                  className={`tech-label px-3 py-2 border cursor-pointer transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#1A1A1E] text-white border-[#1A1A1E]'
                      : 'bg-white text-[#1A1A1E] border-[#CCCCCC] hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E]'
                  }`}
                >
                  {sec.num} / {sec.key}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 pt-3 border-t border-[#CCCCCC]">
            <div className="relative flex items-center">
              <Search size={14} className="absolute left-3 text-[#66666A] pointer-events-none" />
              <input
                type="text"
                aria-label="Buscar en el archivo"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por código (ARQ-01), proyecto, cátedra, @colaborador o etiqueta..."
                className="w-full border border-[#CCCCCC] bg-white pl-9 pr-9 py-2 text-xs text-[#1A1A1E] placeholder:text-[#66666A]/70 focus:outline-none focus:border-[#1A1A1E]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Limpiar búsqueda"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 text-[#66666A] hover:text-[#1A1A1E] cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="tech-label border border-[#1A1A1E] bg-white px-3 py-2 text-[#1A1A1E] hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150 cursor-pointer h-[34px]"
                >
                  Limpiar
                </button>
              )}
              <div className="inline-flex border border-[#1A1A1E] h-[34px]">
                <button
                  type="button"
                  onClick={() => onChangeViewMode('index')}
                  className={`tech-label px-3 cursor-pointer transition-colors duration-150 ${
                    viewMode === 'index'
                      ? 'bg-[#1A1A1E] text-white'
                      : 'bg-white text-[#1A1A1E] hover:bg-[#1A1A1E] hover:text-white'
                  }`}
                >
                  ÍNDICE
                </button>
                <span className="w-px self-stretch bg-[#1A1A1E]" />
                <button
                  type="button"
                  onClick={() => onChangeViewMode('grid')}
                  className={`tech-label px-3 cursor-pointer transition-colors duration-150 ${
                    viewMode === 'grid'
                      ? 'bg-[#1A1A1E] text-white'
                      : 'bg-white text-[#1A1A1E] hover:bg-[#1A1A1E] hover:text-white'
                  }`}
                >
                  GRILLA
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Estado vacío */}
        {sectionsWithItems.length === 0 ? (
          <div className="sheet-surface p-10 text-center">
            <p className="tech-label text-[#66666A] m-0">
              No se encontraron proyectos para la búsqueda o apartado seleccionado.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="tech-label mt-4 bg-[#1A1A1E] text-white border border-[#1A1A1E] px-4 py-2.5 cursor-pointer hover:bg-white hover:text-[#1A1A1E] transition-colors duration-150"
            >
              Ver todos los apartados
            </button>
          </div>
        ) : (
          /* Listado separado por los 5 Apartados de Arquitectura */
          <div className="flex flex-col gap-14">
            {sectionsWithItems.map((sec) => (
              <div key={sec.key} id={sec.anchor} className="scroll-mt-[96px]">
                {/* Encabezado técnico del apartado */}
                <div className="bg-[#F7F7F7] border border-[#CCCCCC] border-b-[#1A1A1E] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="tech-label bg-[#1A1A1E] text-white px-2.5 py-1">
                      {sec.num}
                    </span>
                    <h3 className="font-semibold text-sm sm:text-base tracking-[0.12em] uppercase text-[#1A1A1E] m-0">
                      {sec.key}
                    </h3>
                  </div>
                  <span className="tech-label text-[#66666A]">
                    {String(sec.items.length).padStart(2, '0')}{' '}
                    {sec.items.length === 1 ? 'PROYECTO' : 'PROYECTOS'}
                  </span>
                </div>

                {viewMode === 'index' ? (
                  /* ================= VISTA ÍNDICE: [CÓDIGO | PROYECTO | MATERIA / TIPO | EQUIPO / COLAB | AÑO] ================= */
                  <div className="bg-[#F7F7F7] border-x border-b border-[#CCCCCC]">
                    <div className="hidden md:grid md:grid-cols-[88px_minmax(0,1.45fr)_minmax(0,1.2fr)_225px_68px_28px] items-center gap-4 px-5 py-3 border-b border-[#CCCCCC] bg-white">
                      <span className="tech-label text-[#66666A]">Código</span>
                      <span className="tech-label text-[#66666A]">Proyecto</span>
                      <span className="tech-label text-[#66666A]">Materia / Tipo</span>
                      <span className="tech-label text-[#66666A]">Equipo / Colab</span>
                      <span className="tech-label text-[#66666A] text-right">Año</span>
                      <span aria-hidden="true" />
                    </div>

                    {sec.items.map((project) => {
                      const collabText =
                        project.isCollaboration && project.collaborators?.length > 0
                          ? `COLAB: ${project.collaborators.join(', ')}`
                          : 'Individual';
                      return (
                        <div
                          key={`${sec.key}-${project.id}`}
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
                          className="border-b border-[#CCCCCC] last:border-b-0 px-4 sm:px-5 py-4 cursor-pointer transition-colors duration-150 hover:bg-[#1A1A1E] hover:text-white group"
                        >
                          {/* Desktop */}
                          <div className="hidden md:grid md:grid-cols-[88px_minmax(0,1.45fr)_minmax(0,1.2fr)_225px_68px_28px] items-center gap-4">
                            <span className="tech-label text-[#66666A] group-hover:text-white/75">
                              {project.id}
                            </span>
                            <span className="font-semibold text-[14px] truncate">
                              {project.title}
                            </span>
                            <span className="text-[12.5px] text-[#66666A] group-hover:text-white/80 truncate">
                              {project.course}
                            </span>
                            <span className="tech-label text-[#1A1A1E] group-hover:text-white truncate">
                              {collabText}
                            </span>
                            <span className="tech-label text-right text-[#1A1A1E] group-hover:text-white">
                              {project.year}
                            </span>
                            <span className="flex justify-end text-[#66666A] group-hover:text-white">
                              <ArrowUpRight size={15} />
                            </span>
                          </div>

                          {/* Mobile sin scroll horizontal */}
                          <div className="md:hidden flex flex-col gap-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="tech-label text-[#66666A] group-hover:text-white/75">
                                {project.id}
                              </span>
                              <span className="tech-label text-[#1A1A1E] group-hover:text-white">
                                {project.year}
                              </span>
                            </div>
                            <div className="font-semibold text-[14.5px] leading-snug">
                              {project.title}
                            </div>
                            <div className="text-xs text-[#66666A] group-hover:text-white/80">
                              {project.course}
                            </div>
                            {project.isCollaboration && project.collaborators?.length > 0 && (
                              <span className="tech-label text-[#1A1A1E] group-hover:text-white">
                                COLAB: {project.collaborators.join(', ')}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* ================= VISTA GRILLA: TARJETAS #F7F7F7 CON BORDE 1PX #CCCCCC ================= */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
                    {sec.items.map((project) => (
                      <article
                        key={`${sec.key}-${project.id}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => onSelectProject(project)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectProject(project);
                          }
                        }}
                        className="bg-[#F7F7F7] border border-[#CCCCCC] hover:border-[#1A1A1E] transition-colors duration-150 cursor-pointer group flex flex-col"
                      >
                        <div className="relative aspect-square w-full overflow-hidden bg-white border-b border-[#CCCCCC]">
                          <img
                            src={project.coverImage}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          {project.isCollaboration && project.collaborators?.length > 0 && (
                            <span className="tech-label absolute top-2.5 left-2.5 bg-[#1A1A1E] text-white px-2.5 py-1">
                              COLAB: {project.collaborators.join(', ')}
                            </span>
                          )}
                        </div>

                        <div className="p-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="tech-label text-[#66666A] group-hover:text-[#1A1A1E] transition-colors duration-150">
                              {project.id}
                            </span>
                            <span className="tech-label text-[#66666A]">{project.year}</span>
                          </div>
                          <h4 className="font-medium text-[14.5px] text-[#1A1A1E] mt-1.5 m-0 leading-snug">
                            {project.title}
                          </h4>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Vista previa flotante en modo Índice (desktop) */}
        {viewMode === 'index' && hoveredProject && (
          <div
            aria-hidden="true"
            style={{
              left: `${cursorPos.x}px`,
              top: `${cursorPos.y}px`,
            }}
            className="hidden lg:block fixed z-50 pointer-events-none w-[228px] bg-[#F7F7F7] border border-[#1A1A1E] p-2"
          >
            <div className="aspect-square overflow-hidden bg-white border border-[#CCCCCC]">
              <img
                src={hoveredProject.coverImage}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-2 flex items-center justify-between gap-2">
              <span className="tech-label text-[#1A1A1E]">{hoveredProject.id}</span>
              <span className="tech-label text-[#66666A]">{hoveredProject.year}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

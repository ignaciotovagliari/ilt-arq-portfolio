import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { Lightbox } from './Lightbox';

const GALLERY_FILTERS = [
  { id: 'todo', label: 'Todo' },
  { id: 'planimetria-cortes', label: 'Planimetrías y Cortes' },
  { id: 'renders-esquemas', label: 'Renders / Esquemas' },
];

export function ProjectDossier({ project, prevProject, nextProject, onClose, onSelectProject }) {
  const [galleryFilter, setGalleryFilter] = useState('todo');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setGalleryFilter('todo');
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [project?.id]);

  const gallery = project?.gallery || [];

  const counts = useMemo(() => {
    const planimetriaCortes = gallery.filter(
      (item) => item.type === 'planimetria' || item.type === 'corte'
    ).length;
    const rendersEsquemas = gallery.filter(
      (item) => item.type === 'render' || item.type === 'esquema' || item.type === 'foto'
    ).length;
    return {
      todo: gallery.length,
      'planimetria-cortes': planimetriaCortes,
      'renders-esquemas': rendersEsquemas,
    };
  }, [gallery]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'todo') return gallery;
    if (galleryFilter === 'planimetria-cortes') {
      return gallery.filter((item) => item.type === 'planimetria' || item.type === 'corte');
    }
    return gallery.filter(
      (item) => item.type === 'render' || item.type === 'esquema' || item.type === 'foto'
    );
  }, [gallery, galleryFilter]);

  if (!project) return null;

  const techRows = [
    { label: 'Código', value: project.id },
    { label: 'Apartado', value: project.section },
    { label: 'Materia / Cátedra', value: project.course },
    { label: 'Año', value: String(project.year) },
    { label: 'Programa', value: project.program },
    { label: 'Ubicación', value: project.location },
    { label: 'Escala / Superficie', value: project.scale },
    ...(project.isCollaboration && project.collaborators?.length > 0
      ? [{ label: 'Equipo / Colaboración', value: `COLAB: ${project.collaborators.join(', ')}` }]
      : []),
  ];

  return (
    <article className="py-10 sm:py-14">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Barra superior de retorno */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#1A1A1E]">
          <button
            type="button"
            onClick={onClose}
            className="tech-label inline-flex items-center gap-2 border border-[#1A1A1E] bg-[#F7F7F7] text-[#1A1A1E] px-4 py-2 hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft size={14} /> Volver al Archivo
          </button>

          <span className="tech-label text-[#66666A]">
            Dossier Técnico · {project.id} / {project.year}
          </span>
        </div>

        {/* Contenedor principal tipo lámina (#F7F7F7 con borde 1px #CCCCCC sobre #EAEAEA) */}
        <div className="bg-[#F7F7F7] border border-[#CCCCCC] p-6 sm:p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Izquierda: Título y memoria descriptiva */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <span className="tech-label text-[#66666A]">
                  {project.id} · {project.section}
                </span>
                <h1 className="font-bold text-3xl sm:text-5xl tracking-[-0.025em] leading-[1.06] text-[#1A1A1E] mt-3 mb-6">
                  {project.title}
                </h1>

                <span className="tech-label text-[#66666A] block mb-2.5">Memoria Descriptiva</span>
                <p className="font-normal text-[14.5px] leading-[1.8] text-[#1A1A1E]/90 m-0">
                  {project.description}
                </p>
              </div>

              {project.tags?.length > 0 && (
                <div className="pt-5 border-t border-[#CCCCCC]">
                  <span className="tech-label text-[#66666A] block mb-2.5">
                    Materiales y Herramientas
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="tech-label border border-[#CCCCCC] bg-white px-2.5 py-1 text-[#1A1A1E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Derecha: Ficha Técnica 1px + botón negro VER EN INSTAGRAM */}
            <aside className="lg:col-span-5 bg-white border border-[#CCCCCC] p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="pb-3 border-b border-[#1A1A1E] flex items-center justify-between">
                  <span className="tech-label text-[#1A1A1E]">Ficha Técnica</span>
                  <span className="tech-label text-[#66666A]">{project.id}</span>
                </div>

                <table className="w-full border-collapse">
                  <tbody>
                    {techRows.map((row) => (
                      <tr key={row.label} className="border-b border-[#CCCCCC]">
                        <th className="tech-label text-[#66666A] text-left py-2.5 pr-3 w-[148px] font-medium align-top">
                          {row.label}
                        </th>
                        <td className="text-[13px] font-medium text-[#1A1A1E] py-2.5 tech-value">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {project.instagramUrl && (
                <a
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tech-label w-full inline-flex items-center justify-between bg-[#1A1A1E] text-white border border-[#1A1A1E] px-5 py-3.5 hover:bg-white hover:text-[#1A1A1E] transition-colors duration-150"
                >
                  <span>Ver en Instagram</span>
                  <ArrowUpRight size={15} />
                </a>
              )}
            </aside>
          </div>
        </div>

        {/* Galería con filtros Todo / Planimetrías y Cortes / Renders / Esquemas */}
        <section aria-label="Documentación gráfica del proyecto">
          <div className="bg-[#F7F7F7] border border-[#CCCCCC] border-b-[#1A1A1E] p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="tech-label text-[#66666A]">Documentación Gráfica · @ILT_ARQ</span>
              <h2 className="font-semibold text-lg text-[#1A1A1E] mt-1 m-0">
                Láminas, Cortes y Vistas ({String(filteredGallery.length).padStart(2, '0')})
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filtrar galería">
              {GALLERY_FILTERS.map((f) => {
                const count = counts[f.id] || 0;
                if (f.id !== 'todo' && count === 0) return null;
                const isActive = galleryFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setGalleryFilter(f.id)}
                    className={`tech-label px-3 py-2 border cursor-pointer transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#1A1A1E] text-white border-[#1A1A1E]'
                        : 'bg-white text-[#1A1A1E] border-[#CCCCCC] hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E]'
                    }`}
                  >
                    {f.label}{' '}
                    <span className="opacity-70 ml-1">{String(count).padStart(2, '0')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-10">
            {filteredGallery.map((media, idx) => {
              const imgUrl = media.url || media.src;
              return (
                <figure key={`${imgUrl}-${idx}`} className="m-0 bg-[#F7F7F7] border border-[#CCCCCC] p-3 sm:p-4">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setLightboxIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(idx);
                      }
                    }}
                    className="relative overflow-hidden bg-white border border-[#CCCCCC] cursor-zoom-in group flex justify-center"
                  >
                    <img
                      src={imgUrl}
                      alt={media.caption}
                      loading="lazy"
                      className="w-full max-h-[75vh] object-contain block"
                    />
                    <span className="tech-label absolute bottom-3 right-3 bg-[#1A1A1E] text-white px-3 py-1.5 inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity duration-150">
                      <Maximize2 size={12} /> Ampliar / Zoom
                    </span>
                  </div>

                  <figcaption className="pt-3.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="tech-label text-[#1A1A1E]">{media.caption}</span>
                    <span className="tech-label text-[#66666A]">{media.type}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* Navegación inferior */}
        <nav
          aria-label="Navegación entre proyectos"
          className="mt-14 pt-6 border-t border-[#1A1A1E] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevProject && (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="bg-[#F7F7F7] border border-[#CCCCCC] p-5 text-left cursor-pointer hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E] transition-colors duration-150 group"
            >
              <span className="tech-label text-[#66666A] group-hover:text-white/75 inline-flex items-center gap-1.5">
                <ArrowLeft size={13} /> Proyecto anterior
              </span>
              <div className="font-semibold text-base mt-1.5">
                {prevProject.id} — {prevProject.title}
              </div>
            </button>
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="bg-[#F7F7F7] border border-[#CCCCCC] p-5 text-left sm:text-right cursor-pointer hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E] transition-colors duration-150 group"
            >
              <span className="tech-label text-[#66666A] group-hover:text-white/75 inline-flex items-center gap-1.5">
                Proyecto siguiente <ArrowRight size={13} />
              </span>
              <div className="font-semibold text-base mt-1.5">
                {nextProject.id} — {nextProject.title}
              </div>
            </button>
          )}
        </nav>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={filteredGallery}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </article>
  );
}

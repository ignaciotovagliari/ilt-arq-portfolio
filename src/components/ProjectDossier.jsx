import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { Lightbox } from './Lightbox';

const GALLERY_FILTERS = [
  { id: 'todo', label: 'Todo' },
  { id: 'planimetria', label: 'Planimetrías' },
  { id: 'renders-fotos', label: 'Renders / Fotos' },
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
    const planimetria = gallery.filter(
      (item) => item.type === 'planimetria' || item.type === 'esquema'
    ).length;
    const rendersFotos = gallery.filter(
      (item) => item.type === 'render' || item.type === 'foto'
    ).length;
    return {
      todo: gallery.length,
      planimetria,
      'renders-fotos': rendersFotos,
    };
  }, [gallery]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'todo') return gallery;
    if (galleryFilter === 'planimetria') {
      return gallery.filter((item) => item.type === 'planimetria' || item.type === 'esquema');
    }
    return gallery.filter((item) => item.type === 'render' || item.type === 'foto');
  }, [gallery, galleryFilter]);

  if (!project) return null;

  const techRows = [
    { label: 'Código', value: project.id },
    { label: 'Apartado', value: project.section },
    { label: 'Año', value: String(project.year) },
    { label: 'Ubicación', value: project.location },
    { label: 'Superficie', value: project.area },
    { label: 'Estado', value: project.status },
    ...(project.isCollaboration && project.collaborators?.length > 0
      ? [{ label: 'Colaboración', value: `COLAB: ${project.collaborators.join(', ')}` }]
      : []),
  ];

  return (
    <article className="py-10 sm:py-14">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Barra superior de retorno */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#222228]">
          <button
            type="button"
            onClick={onClose}
            className="tech-label inline-flex items-center gap-2 border border-[#222228] bg-white text-[#222228] px-4 py-2 hover:bg-[#222228] hover:text-white transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft size={14} /> Volver al Archivo
          </button>

          <span className="tech-label text-[#6E6E77]">
            Dossier Técnico · {project.id} / {project.year}
          </span>
        </div>

        {/* Encabezado de 2 columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
          <div className="lg:col-span-7 sheet-surface p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <span className="tech-label text-[#6E6E77]">
                {project.id} · {project.section}
              </span>
              <h1 className="font-bold text-3xl sm:text-5xl tracking-[-0.025em] leading-[1.06] text-[#222228] mt-3 mb-6">
                {project.title}
              </h1>

              <span className="tech-label text-[#6E6E77] block mb-2.5">Memoria Descriptiva</span>
              <p className="font-normal text-[14.5px] leading-[1.8] text-[#222228]/90 m-0">
                {project.description}
              </p>
            </div>

            {project.tags?.length > 0 && (
              <div className="pt-5 border-t border-[#D8D8DC]">
                <span className="tech-label text-[#6E6E77] block mb-2.5">Etiquetas</span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tech-label border border-[#D8D8DC] bg-white px-2.5 py-1 text-[#222228]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 sheet-surface p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="pb-3 border-b border-[#222228] flex items-center justify-between">
                <span className="tech-label text-[#222228]">Ficha Técnica</span>
                <span className="tech-label text-[#6E6E77]">{project.id}</span>
              </div>

              <table className="w-full border-collapse">
                <tbody>
                  {techRows.map((row) => (
                    <tr key={row.label} className="border-b border-[#D8D8DC]">
                      <th className="tech-label text-[#6E6E77] text-left py-3 pr-4 w-[130px] font-medium">
                        {row.label}
                      </th>
                      <td className="text-[13.5px] font-medium text-[#222228] py-3 tech-value">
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
                className="tech-label w-full inline-flex items-center justify-between bg-[#222228] text-white border border-[#222228] px-5 py-3.5 hover:bg-white hover:text-[#222228] transition-colors duration-150"
              >
                <span>Ver en Instagram</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </aside>
        </div>

        {/* Galería con filtros Todo / Planimetrías / Renders / Fotos */}
        <section aria-label="Documentación gráfica del proyecto">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-8 border-b border-[#222228]">
            <div>
              <span className="tech-label text-[#6E6E77]">Documentación Gráfica · @ILT_ARQ</span>
              <h2 className="font-semibold text-xl text-[#222228] mt-1 m-0">
                Láminas y Registros ({String(filteredGallery.length).padStart(2, '0')})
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
                        ? 'bg-[#222228] text-white border-[#222228]'
                        : 'bg-white text-[#222228] border-[#D8D8DC] hover:bg-[#222228] hover:text-white hover:border-[#222228]'
                    }`}
                  >
                    {f.label}{' '}
                    <span className="opacity-70 ml-1">{String(count).padStart(2, '0')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-12">
            {filteredGallery.map((media, idx) => {
              const imgUrl = media.url || media.src;
              return (
                <figure key={`${imgUrl}-${idx}`} className="m-0 sheet-surface p-3 sm:p-4">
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
                    className="relative overflow-hidden bg-white cursor-zoom-in group flex justify-center"
                  >
                    <img
                      src={imgUrl}
                      alt={media.caption}
                      loading="lazy"
                      className="w-full max-h-[75vh] object-contain block"
                    />
                    <span className="tech-label absolute bottom-3 right-3 bg-[#222228] text-white px-3 py-1.5 inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity duration-150">
                      <Maximize2 size={12} /> Ampliar / Zoom
                    </span>
                  </div>

                  <figcaption className="pt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#D8D8DC] mt-3.5">
                    <span className="tech-label text-[#222228]">{media.caption}</span>
                    <span className="tech-label text-[#6E6E77]">{media.type}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* Navegación inferior */}
        <nav
          aria-label="Navegación entre proyectos"
          className="mt-16 pt-6 border-t border-[#222228] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevProject && (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="sheet-surface p-5 text-left cursor-pointer hover:bg-[#222228] hover:text-white hover:border-[#222228] transition-colors duration-150 group"
            >
              <span className="tech-label text-[#6E6E77] group-hover:text-white/75 inline-flex items-center gap-1.5">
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
              className="sheet-surface p-5 text-left sm:text-right cursor-pointer hover:bg-[#222228] hover:text-white hover:border-[#222228] transition-colors duration-150 group"
            >
              <span className="tech-label text-[#6E6E77] group-hover:text-white/75 inline-flex items-center gap-1.5">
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

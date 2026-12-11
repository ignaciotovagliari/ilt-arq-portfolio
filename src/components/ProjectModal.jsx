import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export function ProjectModal({ project, onClose, onNavigate }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const mainImage = project.gallery?.[0] || { src: project.image, caption: project.subtitle };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#222228]/60 overflow-y-auto p-4 sm:p-8 flex justify-center items-start"
    >
      <div className="w-full max-w-[1040px] bg-white border border-[#222228] my-auto">
        {/* Barra superior */}
        <div className="sticky top-0 z-10 bg-white border-b border-[#D8D8DC] px-5 sm:px-7 py-3.5 flex items-center justify-between gap-4">
          <span className="tech-label text-[#222228]">
            {project.code} · {project.categoryLabel} · {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="tech-label inline-flex items-center gap-1.5 border border-[#222228] px-3 py-1.5 text-[#222228] hover:bg-[#222228] hover:text-white cursor-pointer transition-colors"
          >
            Cerrar <X size={13} />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-5 sm:p-8 lg:p-10">
          <h2 className="font-bold text-2xl sm:text-4xl tracking-[-0.02em] text-[#222228] m-0">
            {project.title}
          </h2>
          <p className="font-light tracking-[0.04em] text-sm sm:text-base text-[#6E6E77] mt-2 mb-6">
            {project.subtitle}
          </p>

          <div className="border border-[#D8D8DC] bg-[#F4F4F6]">
            <img
              src={mainImage.src}
              alt={project.title}
              className="w-full aspect-[16/10] object-cover block"
            />
          </div>
          <p className="tech-label text-[#6E6E77] mt-2.5 mb-8">{mainImage.caption}</p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-4 border-t border-[#222228]" aria-label="Ficha técnica">
              {[
                { label: 'Ubicación', value: project.location },
                { label: 'Año', value: project.year },
                { label: 'Programa', value: project.program },
                { label: 'Escala', value: project.scale },
                { label: 'Contexto', value: project.institution },
                ...(project.collaborators?.length
                  ? [{ label: 'Colaboración', value: project.collaborators.join(', ') }]
                  : []),
              ].map((row) => (
                <div key={row.label} className="py-3 border-b border-[#D8D8DC]">
                  <div className="tech-label text-[#6E6E77]">{row.label}</div>
                  <div className="text-[13.5px] font-normal text-[#222228] mt-1 tech-value">
                    {row.value}
                  </div>
                </div>
              ))}
            </aside>

            <div className="lg:col-span-8">
              <span className="tech-label text-[#6E6E77]">Memoria Descriptiva</span>
              <div className="mt-3 flex flex-col gap-4 text-[14.5px] font-normal leading-[1.75] text-[#222228]/90">
                {project.memoria.map((paragraph, idx) => (
                  <p key={idx} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>

              {project.concepts?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-[#D8D8DC]">
                  {project.concepts.map((tag) => (
                    <span
                      key={tag}
                      className="tech-label border border-[#D8D8DC] px-2.5 py-1 text-[#6E6E77]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Pie de navegación */}
        <div className="border-t border-[#D8D8DC] px-5 sm:px-7 py-3.5 flex items-center justify-between bg-white">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            className="tech-label inline-flex items-center gap-1.5 text-[#6E6E77] hover:text-[#222228] cursor-pointer"
          >
            <ArrowLeft size={13} /> Obra anterior
          </button>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            className="tech-label inline-flex items-center gap-1.5 text-[#6E6E77] hover:text-[#222228] cursor-pointer"
          >
            Siguiente obra <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

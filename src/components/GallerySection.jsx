import React, { useMemo, useState } from 'react';
import { asset } from '../utils/asset';

const GALLERY_SECTIONS = [
  { key: 'PROYECTOS', anchor: 'proyectos' },
  { key: 'CONCURSOS', anchor: 'concursos' },
  { key: 'INTERVENCIONES URBANAS', anchor: 'intervenciones-urbanas' },
  { key: 'REPRESENTACIÓN Y DETALLES', anchor: 'representacion-detalles' },
  { key: 'COLABORACIONES', anchor: 'colaboraciones', isCollabSection: true },
];

export function GallerySection({ posts, onSelectPost }) {
  const [activeFilter, setActiveFilter] = useState('TODOS');

  const visibleSections = useMemo(() => {
    const list =
      activeFilter === 'TODOS'
        ? GALLERY_SECTIONS
        : GALLERY_SECTIONS.filter((s) => s.key === activeFilter);

    return list
      .map((sec) => {
        const items = sec.isCollabSection
          ? posts.filter((p) => p.isCollaboration)
          : posts.filter((p) => p.section === sec.key);
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [posts, activeFilter]);

  return (
    <section id="trabajos" className="py-14 sm:py-20 border-b border-[#CCCCCC] scroll-mt-[72px]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Filtros rápidos de apartados */}
        <div
          className="flex flex-wrap items-center gap-2 pb-10 mb-12 border-b border-[#CCCCCC]"
          role="tablist"
          aria-label="Apartados de trabajos"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'TODOS'}
            onClick={() => setActiveFilter('TODOS')}
            className={`tech-label px-3.5 py-2 border cursor-pointer transition-colors duration-150 ${
              activeFilter === 'TODOS'
                ? 'bg-[#1A1A1E] text-white border-[#1A1A1E]'
                : 'bg-[#F7F7F7] text-[#1A1A1E] border-[#CCCCCC] hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E]'
            }`}
          >
            Todos
          </button>

          {GALLERY_SECTIONS.map((sec) => {
            const isActive = activeFilter === sec.key;
            return (
              <button
                key={sec.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(sec.key)}
                className={`tech-label px-3.5 py-2 border cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#1A1A1E] text-white border-[#1A1A1E]'
                    : 'bg-[#F7F7F7] text-[#1A1A1E] border-[#CCCCCC] hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E]'
                }`}
              >
                {sec.key}
              </button>
            );
          })}
        </div>

        {/* Apartados visuales */}
        <div className="flex flex-col gap-20">
          {visibleSections.map((sec) => (
            <div key={sec.key} id={sec.anchor} className="scroll-mt-[96px]">
              {/* Título limpio + línea divisoria 1px #CCCCCC */}
              <div className="pb-4 mb-8 border-b border-[#CCCCCC]">
                <h2 className="font-semibold text-base sm:text-lg tracking-[0.16em] uppercase text-[#1A1A1E] m-0">
                  {sec.key}
                </h2>
              </div>

              {/* Grilla visual 3 columnas desktop / 1 mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {sec.items.map((post) => {
                  const cover = asset(post.images[0]);
                  const count = post.images.length;
                  return (
                    <article
                      key={`${sec.key}-${post.slug}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => onSelectPost(post)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectPost(post);
                        }
                      }}
                      className="cursor-pointer group flex flex-col"
                    >
                      <div className="aspect-square w-full overflow-hidden bg-[#F7F7F7] border border-[#CCCCCC] group-hover:border-[#1A1A1E] transition-colors duration-150">
                        <img
                          src={cover}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                        />
                      </div>

                      <div className="pt-3.5 flex flex-col gap-1">
                        <h3 className="font-medium text-[14.5px] text-[#1A1A1E] m-0 leading-snug">
                          {post.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="tech-label text-[#66666A]">
                            {count} {count === 1 ? 'IMAGEN' : 'IMÁGENES'}
                          </span>
                          {post.isCollaboration && post.collaborators?.length > 0 && (
                            <span className="tech-label text-[#1A1A1E]">
                              CON {post.collaborators.join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

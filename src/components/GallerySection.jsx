import React, { useMemo, useState } from 'react';
import { asset } from '../utils/asset';

const SECTIONS = [
  { key: 'PROYECTOS', anchor: 'sec-proyectos' },
  { key: 'CONCURSOS', anchor: 'sec-concursos' },
  { key: 'URBANO', anchor: 'sec-urbano' },
  { key: 'DETALLES', anchor: 'sec-detalles' },
  { key: 'COLABORACIONES', anchor: 'sec-colaboraciones', isCollab: true },
];

export function GallerySection({ posts, onSelectPost }) {
  const [activeFilter, setActiveFilter] = useState('TODO');

  const visibleSections = useMemo(() => {
    const list =
      activeFilter === 'TODO' ? SECTIONS : SECTIONS.filter((s) => s.key === activeFilter);

    return list
      .map((sec) => {
        const items = sec.isCollab
          ? posts.filter((p) => p.isCollaboration)
          : posts.filter((p) => p.section === sec.key);
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [posts, activeFilter]);

  return (
    <section id="proyectos" className="pt-14 pb-28 sm:pt-20 sm:pb-36 scroll-mt-16">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Navegación silenciosa por apartados (solo texto, sin cajas) */}
        <div
          role="tablist"
          aria-label="Apartados"
          className="flex flex-wrap items-center gap-x-6 gap-y-2.5 mb-20 sm:mb-24"
        >
          {['TODO', ...SECTIONS.map((s) => s.key)].map((label) => {
            const isActive = activeFilter === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(label)}
                className={`font-medium text-[11px] tracking-[0.16em] uppercase bg-transparent border-0 p-0 cursor-pointer transition-colors duration-200 ${
                  isActive ? 'text-[#1A1A1E]' : 'text-[#7A7A80] hover:text-[#1A1A1E]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Bloques por apartado con generoso aire vertical */}
        <div className="space-y-28 sm:space-y-36">
          {visibleSections.map((sec) => (
            <div key={sec.key} id={sec.anchor}>
              <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-[#7A7A80] mb-10 m-0">
                {sec.key}
              </h2>

              {/* Grilla de 2 columnas en desktop, 1 en mobile, sin bordes ni tarjetas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
                {sec.items.map((post) => {
                  const cover = asset(post.images[0]);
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
                      className="cursor-pointer group"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#E2E2E2]">
                        <img
                          src={cover}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover hover:opacity-90 transition-opacity duration-300"
                        />
                      </div>

                      <p className="mt-3.5 mb-0 font-medium text-[12px] tracking-[0.12em] uppercase text-[#1A1A1E] leading-relaxed">
                        <span>{post.title}</span>
                        {post.isCollaboration && post.collaborators?.length > 0 && (
                          <span className="text-[#7A7A80] font-normal">
                            {' '}
                            / CON {post.collaborators.join(', ')}
                          </span>
                        )}
                      </p>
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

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
    <section id="proyectos" className="pt-5 pb-14 scroll-mt-12">
      <div className="w-full px-4 md:px-8">
        {/* Línea compacta de apartados en texto plano */}
        <div
          role="tablist"
          aria-label="Apartados"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7"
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
                className={`font-medium text-[10px] tracking-[0.18em] uppercase bg-transparent border-0 p-0 cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#6E6E75] hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Apartados con separación controlada */}
        <div>
          {visibleSections.map((sec, secIdx) => (
            <div key={sec.key} id={sec.anchor} className={secIdx === 0 ? '' : 'mt-12'}>
              <h2 className="font-medium text-[10px] tracking-[0.2em] uppercase text-[#6E6E75] mb-3 m-0">
                {sec.key}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-7">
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
                      className="cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#161619]">
                        <img
                          src={cover}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover block"
                        />
                      </div>

                      <p className="mt-2 mb-0 font-medium text-[10px] tracking-[0.12em] uppercase text-white leading-snug">
                        <span>{post.title}</span>
                        {post.isCollaboration && post.collaborators?.length > 0 && (
                          <span className="text-[#6E6E75] font-normal">
                            {' '}
                            / {post.collaborators.join(', ')}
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

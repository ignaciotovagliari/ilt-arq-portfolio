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
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {/* Línea silenciosa de apartados en texto plano */}
        <div
          role="tablist"
          aria-label="Apartados"
          className="flex flex-wrap items-center gap-x-7 gap-y-2.5 mb-20 sm:mb-24"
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
                className={`font-medium text-[11px] tracking-[0.18em] uppercase bg-transparent border-0 p-0 cursor-pointer ${
                  isActive ? 'text-[#1A1A1E]' : 'text-[#8E8E93] hover:text-[#1A1A1E]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Apartados separados únicamente por aire vertical */}
        <div>
          {visibleSections.map((sec, secIdx) => (
            <div key={sec.key} id={sec.anchor} className={secIdx === 0 ? '' : 'mt-28'}>
              <h2 className="font-medium text-[11px] tracking-[0.2em] uppercase text-[#8E8E93] mb-10 m-0">
                {sec.key}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-24">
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
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={cover}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover block"
                        />
                      </div>

                      <p className="mt-3.5 mb-0 font-medium text-[11px] tracking-[0.14em] uppercase text-[#1A1A1E] leading-relaxed">
                        <span>{post.title}</span>
                        {post.isCollaboration && post.collaborators?.length > 0 && (
                          <span className="text-[#8E8E93] font-normal">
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

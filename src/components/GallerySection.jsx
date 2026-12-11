import React, { useMemo } from 'react';
import { asset } from '../utils/asset';

const SECTIONS = [
  { key: 'PROYECTOS', anchor: 'sec-proyectos' },
  { key: 'CONCURSOS', anchor: 'sec-concursos' },
  { key: 'URBANO', anchor: 'sec-urbano' },
  { key: 'EXPLORACIONES MORFOLÓGICAS', anchor: 'sec-exploraciones-morfologicas' },
  { key: 'RENDERS', anchor: 'sec-renders' },
];

export function GallerySection({ posts, activeFilter, onSelectPost }) {
  const visibleSections = useMemo(() => {
    const list =
      activeFilter === 'TODO' ? SECTIONS : SECTIONS.filter((s) => s.key === activeFilter);

    return list
      .map((sec) => {
        const items = posts.filter((p) =>
          Array.isArray(p.sections) ? p.sections.includes(sec.key) : p.section === sec.key
        );
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [posts, activeFilter]);

  return (
    <section id="proyectos" className="bg-white pb-12 scroll-mt-12">
      {visibleSections.map((sec, secIdx) => (
        <div key={sec.key} id={sec.anchor}>
          {/* Franja horizontal de ancho completo en negro sólido (#0E0E10) */}
          <div
            className={`w-full bg-[#0E0E10] text-white py-2 px-4 md:px-8 mb-4 ${
              secIdx === 0 ? 'mt-0' : 'mt-8'
            }`}
          >
            <h2 className="font-medium text-[10px] tracking-[0.22em] uppercase text-white m-0">
              {sec.key}
            </h2>
          </div>

          {/* Grilla compacta 3/2/1 columnas sobre blanco puro */}
          <div className="w-full px-4 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6">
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
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5]">
                      <img
                        src={cover}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover block"
                      />
                    </div>

                    <p className="m-0 pt-1.5 pb-1 px-1 font-medium text-[10px] tracking-[0.12em] uppercase text-[#0E0E10] leading-snug transition-colors duration-150 group-hover:bg-[#0E0E10] group-hover:text-white">
                      <span>{post.title}</span>
                      {post.isCollaboration && post.collaborators?.length > 0 && (
                        <span className="text-[#7A7A80] font-normal group-hover:text-white/70">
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
        </div>
      ))}
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { ProjectEmblem } from './ProjectEmblems';

const FILTERS = [
  { id: 'TODO', label: 'Todo' },
  { id: 'PROYECTOS', label: 'Proyectos' },
  { id: 'CONCURSOS', label: 'Concursos' },
  { id: 'EXPLORACIONES MORFOLÓGICAS', label: 'Exploraciones' },
  { id: 'RENDERS', label: 'Renders' },
];

function getPostSections(post) {
  if (Array.isArray(post.sections) && post.sections.length > 0) {
    return post.sections;
  }
  return post.section ? [post.section] : [];
}

function EmblemTile({ post, onSelectPost }) {
  const [hovered, setHovered] = useState(false);
  const primarySection = getPostSections(post)[0] || '';
  const shortSection =
    primarySection === 'EXPLORACIONES MORFOLÓGICAS' ? 'Exploraciones' : primarySection;

  return (
    <button
      type="button"
      onClick={() => onSelectPost(post)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group w-full text-left bg-transparent border-0 p-0 cursor-pointer flex flex-col"
    >
      {/* Cuadrado sintético con símbolo arquitectónico (BAAG-inspired) */}
      <div className="aspect-square w-full rounded-2xl bg-[var(--surface)] border border-[var(--border)] group-hover:border-[#0E0E10] flex items-center justify-center transition-colors duration-200">
        <ProjectEmblem slug={post.slug} active={hovered} />
      </div>

      {/* Título limpio + categoría discreta debajo */}
      <div className="pt-3 px-0.5">
        <h3 className="m-0 font-medium text-[12.5px] sm:text-[13px] text-[var(--fg)] leading-snug">
          {post.title}
        </h3>
        <span className="block mt-0.5 text-[10px] font-medium tracking-[0.12em] uppercase text-[var(--accent)]">
          {shortSection}
        </span>
      </div>
    </button>
  );
}

export function GallerySection({ posts, activeFilter, onSelectFilter, onSelectPost }) {
  const filteredPosts = useMemo(() => {
    if (activeFilter === 'TODO') return posts;
    return posts.filter((p) => getPostSections(p).includes(activeFilter));
  }, [posts, activeFilter]);

  return (
    <section
      id="proyectos"
      aria-label="Obras"
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24 scroll-mt-20"
    >
      {/* Cabecera sintética + Filtros */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-12">
        <h2 className="m-0 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.03em] leading-none text-[var(--fg)]">
          Obras
        </h2>

        <div
          role="tablist"
          aria-label="Filtrar obras"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectFilter?.(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.06em] transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[var(--fg)] text-white border-[var(--fg)]'
                    : 'bg-transparent text-[var(--accent)] border-[var(--border)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grilla de símbolos arquitectónicos sintéticos (5x2 en desktop) */}
      <div
        key={activeFilter}
        className="view-enter grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 sm:gap-x-5 gap-y-8 sm:gap-y-10"
      >
        {filteredPosts.map((post) => (
          <EmblemTile key={post.slug} post={post} onSelectPost={onSelectPost} />
        ))}
      </div>
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { asset } from '../utils/asset';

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

function ProjectCard({ post, onSelectPost }) {
  const [scrubIndex, setScrubIndex] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const previewSlides = useMemo(() => {
    const raw = post.coverImage
      ? [post.coverImage, ...post.images.filter((img) => img !== post.coverImage)]
      : post.images;
    return raw.slice(0, 6);
  }, [post.coverImage, post.images]);

  const activeImage = asset(previewSlides[scrubIndex] || post.images[0]);
  const primarySection = getPostSections(post)[0] || '';

  const handleMouseMove = (e) => {
    if (previewSlides.length <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(0.9999, (e.clientX - rect.left) / rect.width));
    setScrubIndex(Math.floor(relX * previewSlides.length));
    setIsScrubbing(true);
  };

  const handleMouseLeave = () => {
    setScrubIndex(0);
    setIsScrubbing(false);
  };

  return (
    <button
      type="button"
      onClick={() => onSelectPost(post)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group w-full text-left bg-transparent border-0 p-0 cursor-pointer flex flex-col"
    >
      {/* Imagen protagonista limpia, sin badges encima */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border)]">
        <img
          src={activeImage}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover object-center block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Indicador mínimo de hover scrubbing en desktop */}
        {previewSlides.length > 1 && isScrubbing && (
          <div
            aria-hidden="true"
            className="absolute inset-x-3 bottom-3 flex gap-1"
          >
            {previewSlides.map((_, idx) => (
              <span
                key={idx}
                className={`h-[2px] flex-1 rounded-full ${
                  idx === scrubIndex ? 'bg-white' : 'bg-white/35'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Solo título + categoría */}
      <div className="pt-3 px-0.5 flex items-baseline justify-between gap-3">
        <h3 className="m-0 font-medium text-[13.5px] sm:text-[14px] text-[var(--fg)] leading-snug group-hover:opacity-70 transition-opacity">
          {post.title}
        </h3>
        <span className="text-[10px] font-medium tracking-[0.12em] uppercase text-[var(--accent)] shrink-0">
          {primarySection === 'EXPLORACIONES MORFOLÓGICAS' ? 'EXPLORACIONES' : primarySection}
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
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24 scroll-mt-20"
    >
      {/* Cabecera sintética + Filtros */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9 sm:mb-11">
        <h2 className="m-0 text-[clamp(1.6rem,3.2vw,2.4rem)] font-semibold tracking-[-0.03em] leading-none text-[var(--fg)]">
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
                    ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]'
                    : 'bg-transparent text-[var(--accent)] border-[var(--border)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grilla uniforme y limpia */}
      <div
        key={activeFilter}
        className="view-enter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9"
      >
        {filteredPosts.map((post) => (
          <ProjectCard key={post.slug} post={post} onSelectPost={onSelectPost} />
        ))}
      </div>
    </section>
  );
}

import React, { useMemo, useRef, useState } from 'react';
import { asset } from '../utils/asset';

const SECTIONS = [
  { key: 'PROYECTOS', anchor: 'sec-proyectos' },
  { key: 'CONCURSOS', anchor: 'sec-concursos' },
  { key: 'EXPLORACIONES MORFOLÓGICAS', anchor: 'sec-exploraciones-morfologicas' },
  { key: 'RENDERS', anchor: 'sec-renders' },
];

function ProjectCard({ post, onSelectPost }) {
  const previewSlides = useMemo(() => {
    const first = post.coverImage || post.images[0];
    const rest = post.images.slice(1);
    return [first, ...rest].slice(0, 6).map((src) => asset(src));
  }, [post]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const preloadedRef = useRef(false);

  const isFinePointer = () =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(pointer: fine)').matches);

  const handleMouseEnter = () => {
    if (!isFinePointer() || previewSlides.length <= 1) return;
    setIsScrubbing(true);
    if (!preloadedRef.current) {
      preloadedRef.current = true;
      previewSlides.slice(1).forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }
  };

  const handleMouseMove = (e) => {
    if (!isFinePointer() || previewSlides.length <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(0.9999, Math.max(0, (e.clientX - rect.left) / rect.width));
    const idx = Math.floor(ratio * previewSlides.length);
    if (idx !== activeSlide) {
      setActiveSlide(idx);
    }
  };

  const handleMouseLeave = () => {
    setActiveSlide(0);
    setIsScrubbing(false);
  };

  return (
    <article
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
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]"
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src={previewSlides[activeSlide] || previewSlides[0]}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover object-center block"
        />

        {/* Línea indicadora ultrafina de 2px en el borde inferior (solo hover en desktop) */}
        {previewSlides.length > 1 && (
          <div
            aria-hidden="true"
            className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--bg)]/60 pointer-events-none transition-opacity duration-150 ${
              isScrubbing ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="h-full bg-[var(--fg)] transition-transform duration-100"
              style={{
                width: `${100 / previewSlides.length}%`,
                transform: `translate3d(${activeSlide * 100}%, 0, 0)`,
              }}
            />
          </div>
        )}
      </div>

      <p className="m-0 pt-1.5 pb-1 px-1 font-medium text-[10px] tracking-[0.12em] uppercase text-[var(--fg)] leading-snug transition-colors duration-150 group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)]">
        <span>{post.title}</span>
        {post.isCollaboration && post.collaborators?.length > 0 && (
          <span className="text-[var(--muted)] font-normal group-hover:text-[var(--bg)]/70">
            {' '}
            / {post.collaborators.join(', ')}
          </span>
        )}
      </p>
    </article>
  );
}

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
    <section
      id="proyectos"
      key={activeFilter}
      className="arch-cut-enter bg-[var(--bg)] pb-12 scroll-mt-12"
    >
      {visibleSections.map((sec, secIdx) => (
        <div key={sec.key} id={sec.anchor}>
          {/* Franja horizontal de ancho completo con polaridad invertida */}
          <div
            className={`w-full bg-[var(--fg)] text-[var(--bg)] py-2 px-4 md:px-8 mb-4 ${
              secIdx === 0 ? 'mt-0' : 'mt-8'
            }`}
          >
            <h2 className="font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--bg)] m-0">
              {sec.key}
            </h2>
          </div>

          {/* Grilla compacta 3/2/1 columnas */}
          <div className="w-full px-4 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6">
              {sec.items.map((post) => (
                <ProjectCard
                  key={`${sec.key}-${post.slug}`}
                  post={post}
                  onSelectPost={onSelectPost}
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

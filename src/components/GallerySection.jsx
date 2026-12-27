import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { asset } from '../utils/asset';

const FILTERS = [
  'TODO',
  'PROYECTOS',
  'CONCURSOS',
  'EXPLORACIONES MORFOLÓGICAS',
  'RENDERS',
];

function getPostSections(post) {
  if (Array.isArray(post.sections) && post.sections.length > 0) {
    return post.sections;
  }
  return post.section ? [post.section] : [];
}

function ProjectCard({ post, featured = false, onSelectPost }) {
  const [scrubIndex, setScrubIndex] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const previewSlides = useMemo(() => {
    const raw = post.coverImage
      ? [post.coverImage, ...post.images.filter((img) => img !== post.coverImage)]
      : post.images;
    return raw.slice(0, 6);
  }, [post.coverImage, post.images]);

  const activeImage = asset(previewSlides[scrubIndex] || post.images[0]);
  const primarySection = getPostSections(post)[0] || 'OBRA';

  const handleMouseMove = (e) => {
    if (previewSlides.length <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(0.9999, (e.clientX - rect.left) / rect.width));
    const idx = Math.floor(relX * previewSlides.length);
    setScrubIndex(idx);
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
      className={`group relative w-full text-left rounded-[22px] sm:rounded-[26px] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] p-2.5 sm:p-3 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_22px_54px_rgba(0,0,0,0.09)] cursor-pointer flex flex-col ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Marco de imagen redondeado con hover scrubbing en desktop */}
      <div
        className={`relative w-full overflow-hidden rounded-[16px] sm:rounded-[18px] bg-[var(--surface-subtle)] ${
          featured ? 'aspect-[4/3] lg:aspect-[16/9]' : 'aspect-[4/3]'
        }`}
      >
        <img
          src={activeImage}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover object-center block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Pill flotante superior izquierda: Categoría */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-[#0A0A0D]/75 backdrop-blur-md text-white text-[9px] font-semibold tracking-[0.16em] uppercase border border-white/15">
            {primarySection}
          </span>
          {post.isCollaboration && post.collaborators?.length > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[#0A0A0D] text-[9px] font-semibold tracking-[0.1em]">
              {post.collaborators[0]}
            </span>
          )}
        </div>

        {/* Pill flotante superior derecha: Cantidad de láminas */}
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0A0A0D]/70 backdrop-blur-md text-white/90 text-[9px] font-medium tracking-[0.12em] tabular-nums border border-white/10">
          <Layers className="w-2.5 h-2.5" />
          {post.images.length}
        </div>

        {/* Indicador segmentado de hover scrubbing (desktop) */}
        {previewSlides.length > 1 && (
          <div
            aria-hidden="true"
            className={`absolute inset-x-3 bottom-3 flex gap-1 transition-opacity duration-200 ${
              isScrubbing ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'
            }`}
          >
            {previewSlides.map((_, idx) => (
              <span
                key={idx}
                className={`h-[3px] flex-1 rounded-full transition-colors duration-150 ${
                  idx === scrubIndex ? 'bg-white' : 'bg-white/35'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pie de tarjeta editorial */}
      <div className="pt-3.5 pb-1.5 px-1.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="m-0 font-semibold text-[14px] sm:text-[15px] tracking-[-0.01em] text-[var(--fg)] leading-snug">
            {post.title}
          </h3>
          {post.caption && (
            <p className="mt-1 mb-0 text-[12px] font-normal text-[var(--muted)] line-clamp-1 leading-relaxed">
              {post.caption}
            </p>
          )}
        </div>

        <span className="w-9 h-9 rounded-full bg-[var(--surface-subtle)] group-hover:bg-[var(--fg)] text-[var(--fg)] group-hover:text-[var(--bg)] flex items-center justify-center shrink-0 transition-all duration-200">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

  const inlineThumbs = useMemo(() => {
    const slugs = ['jardin-de-infantes-1', 'centro-cultural-libertador', 'proyecto-fader'];
    return slugs
      .map((s) => posts.find((p) => p.slug === s))
      .filter(Boolean)
      .map((p) => ({
        post: p,
        src: asset(p.coverImage || p.images[0]),
      }));
  }, [posts]);

  const marqueePosts = useMemo(() => [...posts, ...posts], [posts]);

  const gridClass =
    activeFilter === 'TODO'
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : filteredPosts.length === 1
        ? 'grid-cols-1 max-w-4xl mx-auto'
        : filteredPosts.length === 2 || filteredPosts.length === 4
          ? 'grid-cols-1 md:grid-cols-2'
          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="w-full">
      {/* Declaración editorial con miniaturas integradas (Krea 3D + Wannathis) */}
      <section
        aria-label="Enfoque del estudio"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-10 sm:pb-14"
      >
        <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] uppercase text-[var(--muted)] mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E6562B]" />
          <span>[00] ENFOQUE · ARQUITECTURA &amp; REPRESENTACIÓN</span>
        </div>

        <p className="m-0 text-[clamp(1.55rem,3.6vw,3.15rem)] leading-[1.2] tracking-[-0.03em] text-[var(--fg)] font-light max-w-5xl">
          Proyectamos{' '}
          {inlineThumbs[0] && (
            <button
              type="button"
              onClick={() => onSelectPost(inlineThumbs[0].post)}
              aria-label={inlineThumbs[0].post.title}
              className="inline-block align-middle mx-1 w-14 h-9 sm:w-20 sm:h-12 rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] hover:scale-105 transition-transform duration-200 cursor-pointer p-0"
            >
              <img
                src={inlineThumbs[0].src}
                alt=""
                className="w-full h-full object-cover block"
              />
            </button>
          )}{' '}
          <strong className="font-semibold">espacios racionales</strong>, concursos{' '}
          {inlineThumbs[1] && (
            <button
              type="button"
              onClick={() => onSelectPost(inlineThumbs[1].post)}
              aria-label={inlineThumbs[1].post.title}
              className="inline-block align-middle mx-1 w-14 h-9 sm:w-20 sm:h-12 rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] hover:scale-105 transition-transform duration-200 cursor-pointer p-0"
            >
              <img
                src={inlineThumbs[1].src}
                alt=""
                className="w-full h-full object-cover block"
              />
            </button>
          )}{' '}
          y{' '}
          <strong className="font-semibold">visualizaciones 3D</strong>{' '}
          {inlineThumbs[2] && (
            <button
              type="button"
              onClick={() => onSelectPost(inlineThumbs[2].post)}
              aria-label={inlineThumbs[2].post.title}
              className="inline-block align-middle mx-1 w-14 h-9 sm:w-20 sm:h-12 rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] hover:scale-105 transition-transform duration-200 cursor-pointer p-0"
            >
              <img
                src={inlineThumbs[2].src}
                alt=""
                className="w-full h-full object-cover block"
              />
            </button>
          )}{' '}
          con precisión constructiva.
        </p>
      </section>

      {/* Marquesina infinita de obras reales (Krea 3D + Wannathis) */}
      <div className="relative w-full overflow-hidden py-4 sm:py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 z-10"
          style={{ background: 'linear-gradient(90deg, var(--bg) 0%, transparent 100%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 z-10"
          style={{ background: 'linear-gradient(270deg, var(--bg) 0%, transparent 100%)' }}
        />

        <div className="animate-marquee gap-3.5 sm:gap-4 px-2">
          {marqueePosts.map((post, idx) => (
            <button
              key={`${post.slug}-${idx}`}
              type="button"
              onClick={() => onSelectPost(post)}
              className="group relative w-[210px] sm:w-[250px] aspect-[4/3] shrink-0 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-0 cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
            >
              <img
                src={asset(post.coverImage || post.images[0])}
                alt={post.title}
                loading="lazy"
                className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="block text-[10px] font-semibold text-white truncate">
                  {post.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Sección principal de Obras con filtros en píldora y grilla Bento */}
      <section
        id="proyectos"
        aria-label="Archivo de obras"
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24 scroll-mt-24"
      >
        {/* Cabecera + Filtros */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="block text-[10px] font-medium tracking-[0.22em] uppercase text-[var(--muted)] mb-2.5">
              [01] ARCHIVO DE OBRAS
            </span>
            <h2 className="m-0 text-[clamp(1.8rem,4vw,3.1rem)] font-semibold tracking-[-0.03em] leading-[1.05] text-[var(--fg)]">
              Obras seleccionadas
            </h2>
          </div>

          {/* Barra de filtros en píldoras */}
          <div
            role="tablist"
            aria-label="Filtrar obras por categoría"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const count =
                filter === 'TODO'
                  ? posts.length
                  : posts.filter((p) => getPostSections(p).includes(filter)).length;

              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectFilter?.(filter)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)] shadow-[0_8px_20px_rgba(0,0,0,0.12)]'
                      : 'bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`text-[9px] tabular-nums ${
                      isActive ? 'opacity-70' : 'opacity-55'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla curada (en TODO, ítems 0 y 4 son destacados 2x en desktop para cerrar 4 filas perfectas) */}
        <div key={activeFilter} className={`view-enter grid gap-5 sm:gap-6 ${gridClass}`}>
          {filteredPosts.map((post, idx) => {
            const isFeatured = activeFilter === 'TODO' && (idx === 0 || idx === 4);
            return (
              <ProjectCard
                key={post.slug}
                post={post}
                featured={isFeatured}
                onSelectPost={onSelectPost}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}

import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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

function formatShortSection(section) {
  return section === 'EXPLORACIONES MORFOLÓGICAS' ? 'Exploraciones' : section;
}

/**
 * Ritmo experimental asimétrico en grilla de 12 columnas:
 * alterna obras panorámicas, piezas verticales desplazadas y una obra destacada a ancho completo.
 */
function getExperimentalSlot(idx, isAll) {
  if (!isAll) {
    return idx % 2 === 0
      ? { colClass: 'lg:col-span-7', aspectClass: 'aspect-[16/10]', offsetClass: '' }
      : { colClass: 'lg:col-span-5', aspectClass: 'aspect-[4/4.3]', offsetClass: 'lg:mt-14' };
  }

  const pattern = idx % 5;
  if (pattern === 0) {
    return { colClass: 'lg:col-span-7', aspectClass: 'aspect-[16/10]', offsetClass: '' };
  }
  if (pattern === 1) {
    return { colClass: 'lg:col-span-5', aspectClass: 'aspect-[4/4.3]', offsetClass: 'lg:mt-16' };
  }
  if (pattern === 2) {
    return { colClass: 'lg:col-span-5', aspectClass: 'aspect-[4/4.2]', offsetClass: '' };
  }
  if (pattern === 3) {
    return { colClass: 'lg:col-span-7', aspectClass: 'aspect-[16/10]', offsetClass: 'lg:mt-14' };
  }
  // pattern === 4 (ej: Centro Cultural Libertador 1.º Puesto Nacional): protagonista a ancho completo
  return {
    colClass: 'lg:col-span-12',
    aspectClass: 'aspect-[16/10] lg:aspect-[21/9]',
    offsetClass: 'lg:my-4',
  };
}

function ExperimentalCard({ post, index, slot, onSelectPost }) {
  const [scrubIndex, setScrubIndex] = useState(0);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const previewSlides = useMemo(() => {
    const raw = post.coverImage
      ? [post.coverImage, ...post.images.filter((img) => img !== post.coverImage)]
      : post.images;
    return raw.slice(0, 6);
  }, [post.coverImage, post.images]);

  const activeImage = asset(previewSlides[scrubIndex] || post.images[0]);
  const primarySection = formatShortSection(getPostSections(post)[0] || '');
  const orderNumber = String(index + 1).padStart(2, '0');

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
    <div className={`col-span-12 ${slot.colClass} ${slot.offsetClass}`}>
      <button
        type="button"
        onClick={() => onSelectPost(post)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group w-full text-left bg-transparent border-0 p-0 cursor-pointer flex flex-col"
      >
        {/* Cabecera editorial con número de orden gigante */}
        <div className="flex items-baseline justify-between gap-4 mb-2.5 px-1">
          <span className="font-light text-[clamp(1.6rem,2.6vw,2.35rem)] leading-none tracking-[-0.04em] text-black/20 group-hover:text-[#0E0E10] transition-colors duration-300 tabular-nums">
            {orderNumber}
          </span>
          <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--accent)]">
            {primarySection}
          </span>
        </div>

        {/* Marco de vidrio esmerilado con imagen real y hover scrubbing */}
        <div className="rounded-[24px] glass-panel p-2.5 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_24px_56px_rgba(14,14,16,0.12)]">
          <div
            className={`relative w-full overflow-hidden rounded-[16px] bg-[var(--surface-subtle)] ${slot.aspectClass}`}
          >
            <img
              src={activeImage}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover object-center block transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            {previewSlides.length > 1 && isScrubbing && (
              <div aria-hidden="true" className="absolute inset-x-3 bottom-3 flex gap-1">
                {previewSlides.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-[2.5px] flex-1 rounded-full ${
                      idx === scrubIndex ? 'bg-white' : 'bg-white/40'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Pie cinético */}
          <div className="pt-3.5 pb-1 px-2 flex items-center justify-between gap-4">
            <h3 className="m-0 font-semibold text-[15px] sm:text-[17px] tracking-[-0.015em] text-[var(--fg)] leading-snug transition-transform duration-300 group-hover:translate-x-1.5">
              {post.title}
            </h3>

            <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[var(--accent)] group-hover:text-[#0E0E10] shrink-0 transition-colors">
              <span className="hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                Abrir
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

/**
 * Vista experimental ÍNDICE (estilo Locomotive / Obys / Lusion):
 * Lista tipográfica de gran escala con ventana flotante de vidrio que sigue el cursor.
 */
function ExperimentalIndex({ posts, onSelectPost }) {
  const [hoveredPost, setHoveredPost] = useState(null);
  const previewRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!previewRef.current) return;
    const x = Math.min(window.innerWidth - 340, e.clientX + 28);
    const y = Math.max(84, Math.min(window.innerHeight - 250, e.clientY - 110));
    previewRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <div onMouseMove={handleMouseMove} className="relative view-enter">
      {/* Ventana flotante de vidrio con preview en vivo (solo desktop) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`hidden lg:block fixed top-0 left-0 z-40 w-[300px] rounded-2xl glass-panel p-2 pointer-events-none transition-opacity duration-200 ${
          hoveredPost ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
      >
        {hoveredPost && (
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[var(--surface-subtle)]">
            <img
              src={asset(hoveredPost.coverImage || hoveredPost.images[0])}
              alt=""
              className="w-full h-full object-cover block"
            />
          </div>
        )}
      </div>

      {/* Lista editorial experimental */}
      <div className="rounded-[26px] glass-panel divide-y divide-black/[0.08] overflow-hidden">
        {posts.map((post, idx) => {
          const primarySection = formatShortSection(getPostSections(post)[0] || '');
          return (
            <button
              key={post.slug}
              type="button"
              onClick={() => onSelectPost(post)}
              onMouseEnter={() => setHoveredPost(post)}
              onMouseLeave={() => setHoveredPost(null)}
              className="group w-full text-left px-5 sm:px-8 py-5 sm:py-6 bg-transparent hover:bg-[#0E0E10] text-[var(--fg)] hover:text-white border-0 cursor-pointer transition-colors duration-200 flex items-center justify-between gap-4"
            >
              <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                <span className="font-light text-[13px] sm:text-[15px] text-[var(--accent)] group-hover:text-white/55 tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-medium text-[clamp(1.05rem,2.2vw,1.85rem)] tracking-[-0.025em] leading-tight truncate transition-transform duration-300 group-hover:translate-x-2">
                  {post.title}
                </span>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden sm:inline text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--accent)] group-hover:text-white/65">
                  {primarySection}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--accent)] group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function GallerySection({ posts, activeFilter, onSelectFilter, onSelectPost }) {
  const [viewMode, setViewMode] = useState('espacial');

  const filteredPosts = useMemo(() => {
    if (activeFilter === 'TODO') return posts;
    return posts.filter((p) => getPostSections(p).includes(activeFilter));
  }, [posts, activeFilter]);

  return (
    <section
      id="proyectos"
      aria-label="Obras"
      className="page-wrap pt-16 sm:pt-24 pb-16 sm:pb-24 scroll-mt-20"
    >
      {/* Cabecera + Selector de Vista + Filtros */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="m-0 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] leading-none text-[var(--fg)]">
            Obras
          </h2>

          {/* Selector minimalista Espacial / Índice */}
          <div className="inline-flex items-center p-1 rounded-full glass-panel">
            <button
              type="button"
              onClick={() => setViewMode('espacial')}
              className={`px-3 py-1 rounded-full text-[10px] font-medium tracking-[0.1em] uppercase border-0 cursor-pointer transition-colors ${
                viewMode === 'espacial'
                  ? 'bg-[#0E0E10] text-white'
                  : 'bg-transparent text-[var(--accent)] hover:text-[var(--fg)]'
              }`}
            >
              Espacial
            </button>
            <button
              type="button"
              onClick={() => setViewMode('indice')}
              className={`px-3 py-1 rounded-full text-[10px] font-medium tracking-[0.1em] uppercase border-0 cursor-pointer transition-colors ${
                viewMode === 'indice'
                  ? 'bg-[#0E0E10] text-white'
                  : 'bg-transparent text-[var(--accent)] hover:text-[var(--fg)]'
              }`}
            >
              Índice
            </button>
          </div>
        </div>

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
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.06em] transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#0E0E10] text-white border-[#0E0E10] shadow-[0_6px_18px_rgba(14,14,16,0.16)]'
                    : 'bg-white/60 backdrop-blur-md text-[var(--accent)] border-white/80 hover:text-[var(--fg)] hover:bg-white'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Muestra Experimental */}
      {viewMode === 'indice' ? (
        <ExperimentalIndex posts={filteredPosts} onSelectPost={onSelectPost} />
      ) : (
        <div
          key={activeFilter}
          className="view-enter grid grid-cols-12 gap-x-6 sm:gap-x-8 gap-y-12 sm:gap-y-16 items-start"
        >
          {filteredPosts.map((post, idx) => (
            <ExperimentalCard
              key={post.slug}
              post={post}
              index={idx}
              slot={getExperimentalSlot(idx, activeFilter === 'TODO')}
              onSelectPost={onSelectPost}
            />
          ))}
        </div>
      )}
    </section>
  );
}

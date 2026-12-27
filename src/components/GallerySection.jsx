import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { asset } from '../utils/asset';

const FILTERS = [
  { id: 'TODO', label: 'Todo' },
  { id: 'PROYECTOS', label: 'Proyectos' },
  { id: 'CONCURSOS', label: 'Concursos' },
  { id: 'EXPLORACIONES MORFOLÓGICAS', label: 'Exploraciones' },
  { id: 'RENDERS', label: 'Renders' },
];

/**
 * Ritmo variado 1 → 3 → 2 → 3 → 1 respetando las proporciones reales de cada obra:
 * - Fila 1 (12): Jardín 1/2 (panorámica protagonista)
 * - Fila 2 (4+4+4): Centro Cultural Libertador (4:5) · Curvas Cónicas (4:5) · Calderón (4:5)
 * - Fila 3 (7+5): Jardín 2/2 (4:3) · Vivienda Social (4:3)
 * - Fila 4 (4+4+4): Navarro 3430 · NEXO 1/2 · NEXO 2/2
 * - Fila 5 (12): Proyecto FADER (3:2 ancha de cierre)
 */
const CURATED_ORDER = [
  'jardin-de-infantes-1',
  'centro-cultural-libertador',
  'curvas-conicas',
  'edificio-calderon',
  'jardin-barracas-2',
  'vivienda-interes-social',
  'navarro-3430',
  'proyecto-nexo-1',
  'proyecto-nexo-2',
  'proyecto-fader',
];

const LAYOUT_BY_SLUG = {
  'jardin-de-infantes-1': { col: 'lg:col-span-12', aspect: 'aspect-[4/3] lg:aspect-[16/8.5]' },
  'centro-cultural-libertador': { col: 'sm:col-span-6 lg:col-span-4', aspect: 'aspect-[4/5]' },
  'curvas-conicas': { col: 'sm:col-span-6 lg:col-span-4', aspect: 'aspect-[4/5]' },
  'edificio-calderon': { col: 'sm:col-span-6 lg:col-span-4', aspect: 'aspect-[4/5]' },
  'jardin-barracas-2': { col: 'lg:col-span-7', aspect: 'aspect-[4/3]' },
  'vivienda-interes-social': { col: 'lg:col-span-5', aspect: 'aspect-[4/3]' },
  'navarro-3430': { col: 'sm:col-span-6 lg:col-span-4', aspect: 'aspect-[4/3]' },
  'proyecto-nexo-1': { col: 'sm:col-span-6 lg:col-span-4', aspect: 'aspect-[4/3]' },
  'proyecto-nexo-2': { col: 'sm:col-span-6 lg:col-span-4', aspect: 'aspect-[4/3]' },
  'proyecto-fader': { col: 'lg:col-span-12', aspect: 'aspect-[3/2] lg:aspect-[16/8]' },
};

function getPostSections(post) {
  if (Array.isArray(post.sections) && post.sections.length > 0) {
    return post.sections;
  }
  return post.section ? [post.section] : [];
}

function formatShortSection(section) {
  return section === 'EXPLORACIONES MORFOLÓGICAS' ? 'Exploraciones' : section;
}

function getSlotForPost(post, idx, count, isAll) {
  if (isAll && LAYOUT_BY_SLUG[post.slug]) {
    return LAYOUT_BY_SLUG[post.slug];
  }
  if (count === 1) {
    return { col: 'lg:col-span-12', aspect: 'aspect-[4/3] lg:aspect-[16/9]' };
  }
  if (count === 3) {
    return { col: 'sm:col-span-6 lg:col-span-4', aspect: 'aspect-[4/3]' };
  }
  return idx % 2 === 0
    ? { col: 'lg:col-span-7', aspect: 'aspect-[4/3]' }
    : { col: 'lg:col-span-5', aspect: 'aspect-[4/3]' };
}

/**
 * Tarjeta blanca en vidrio esmerilado con previsualización en GRILLA DE IMÁGENES
 * (contact sheet) dentro del mismo recuadro al pasar el cursor en desktop.
 */
function ExperimentalCard({ post, index, slot, onSelectPost }) {
  const [hoverArmed, setHoverArmed] = useState(false);

  const primarySrc = asset(post.coverImage || post.images[0]);
  const contactImages = useMemo(
    () => post.images.slice(0, 6).map((url) => asset(url)),
    [post.images]
  );

  const primarySection = formatShortSection(getPostSections(post)[0] || '');
  const orderNumber = String(index + 1).padStart(2, '0');
  const gridColsClass =
    contactImages.length <= 2
      ? 'grid-cols-2 grid-rows-1'
      : contactImages.length <= 4
        ? 'grid-cols-2 grid-rows-2'
        : 'grid-cols-3 grid-rows-2';

  return (
    <div className={`col-span-12 ${slot.col}`}>
      <button
        type="button"
        onClick={() => onSelectPost(post)}
        onMouseEnter={() => {
          if (contactImages.length > 1 && !hoverArmed) setHoverArmed(true);
        }}
        className="group w-full h-full text-left bg-transparent border-0 p-0 cursor-pointer flex flex-col"
      >
        {/* Cabecera numérica */}
        <div className="flex items-baseline justify-between gap-4 mb-2 px-1">
          <span className="font-light text-[clamp(1.35rem,2.1vw,1.9rem)] leading-none tracking-[-0.04em] text-black/25 group-hover:text-[#0E0E10] transition-colors duration-200 tabular-nums">
            {orderNumber}
          </span>
          <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--accent)]">
            {primarySection}
          </span>
        </div>

        {/* Marco blanco en vidrio esmerilado */}
        <div className="flex-1 flex flex-col rounded-[22px] glass-panel text-[#0E0E10] p-2.5 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_22px_50px_rgba(14,14,16,0.11)]">
          <div
            className={`relative w-full overflow-hidden rounded-[15px] bg-[var(--surface-subtle)] ${slot.aspect}`}
          >
            {/* Portada principal */}
            <img
              src={primarySrc}
              alt={post.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center block transition-all duration-500 ease-out group-hover:scale-[1.03]"
            />

            {/* Previsualización en grilla de imágenes dentro del recuadro (hover desktop) */}
            {contactImages.length > 1 && hoverArmed && (
              <div
                aria-hidden="true"
                className={`hidden lg:grid ${gridColsClass} gap-1.5 p-1.5 absolute inset-0 bg-white/92 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out pointer-events-none`}
              >
                {contactImages.map((src, i) => (
                  <div
                    key={src}
                    className="w-full h-full overflow-hidden rounded-[8px] bg-[var(--surface-subtle)]"
                  >
                    <img
                      src={src}
                      alt=""
                      decoding="async"
                      className="w-full h-full object-cover object-center block"
                      style={{
                        transitionDelay: `${i * 25}ms`,
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pie de obra */}
          <div className="pt-3.5 pb-1 px-2 flex items-center justify-between gap-4">
            <h3 className="m-0 font-semibold text-[14.5px] sm:text-[16px] tracking-[-0.015em] text-[#0E0E10] leading-snug transition-transform duration-300 group-hover:translate-x-1">
              {post.title}
            </h3>

            <ArrowUpRight className="w-4 h-4 text-[var(--accent)] group-hover:text-[#0E0E10] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </button>
    </div>
  );
}

/**
 * Vista ÍNDICE limpia (sin previsualización de imágenes).
 */
function ExperimentalIndex({ posts, onSelectPost }) {
  return (
    <div className="view-enter rounded-[24px] glass-panel divide-y divide-black/[0.08] overflow-hidden">
      {posts.map((post, idx) => {
        const primarySection = formatShortSection(getPostSections(post)[0] || '');
        return (
          <button
            key={post.slug}
            type="button"
            onClick={() => onSelectPost(post)}
            className="group w-full text-left px-5 sm:px-8 py-5 sm:py-6 bg-transparent hover:bg-[#0E0E10] text-[var(--fg)] hover:text-white border-0 cursor-pointer transition-colors duration-200 flex items-center justify-between gap-4"
          >
            <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
              <span className="font-light text-[13px] sm:text-[15px] text-[var(--accent)] group-hover:text-white/55 tabular-nums shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="font-medium text-[clamp(1rem,2vw,1.65rem)] tracking-[-0.02em] leading-tight truncate transition-transform duration-200 group-hover:translate-x-1.5">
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
  );
}

export function GallerySection({ posts, activeFilter, onSelectFilter, onSelectPost }) {
  const [viewMode, setViewMode] = useState('espacial');

  const orderedPosts = useMemo(() => {
    const filtered =
      activeFilter === 'TODO'
        ? posts
        : posts.filter((p) => getPostSections(p).includes(activeFilter));

    if (activeFilter !== 'TODO') return filtered;

    return [...filtered].sort((a, b) => {
      const ia = CURATED_ORDER.indexOf(a.slug);
      const ib = CURATED_ORDER.indexOf(b.slug);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [posts, activeFilter]);

  return (
    <section
      id="proyectos"
      aria-label="Obras"
      className="page-wrap pt-16 sm:pt-24 pb-16 sm:pb-24 scroll-mt-20"
    >
      {/* Cabecera + Selector de Vista + Filtros */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 sm:mb-12">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="m-0 text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] leading-none text-[var(--fg)]">
            Obras
          </h2>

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

      {/* Muestra Experimental Variada (1 → 3 → 2 → 3 → 1) o Índice limpio */}
      {viewMode === 'indice' ? (
        <ExperimentalIndex posts={orderedPosts} onSelectPost={onSelectPost} />
      ) : (
        <div
          key={activeFilter}
          className="view-enter grid grid-cols-12 gap-x-5 sm:gap-x-7 gap-y-10 sm:gap-y-12 items-stretch"
        >
          {orderedPosts.map((post, idx) => (
            <ExperimentalCard
              key={post.slug}
              post={post}
              index={idx}
              slot={getSlotForPost(post, idx, orderedPosts.length, activeFilter === 'TODO')}
              onSelectPost={onSelectPost}
            />
          ))}
        </div>
      )}
    </section>
  );
}

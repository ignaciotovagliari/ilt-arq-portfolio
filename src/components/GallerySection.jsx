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
 * Orden curado según proporción real medida de cada portada:
 * - Fila 1 (7+5): Jardín 1/2 (4:3 apaisada) + Centro Cultural Libertador (4:5 vertical)
 * - Fila 2 (5+7): Curvas Cónicas (4:5 vertical) + Jardín 2/2 (4:3 apaisada)
 * - Fila 3 (6+6): Vivienda Social (4:3) + Navarro 3430 (4:3)
 * - Fila 4 (6+6): NEXO 1/2 (4:3) + NEXO 2/2 (4:3)
 * - Fila 5 (7+5): FADER (3:2 ancha) + Calderón (4:3)
 */
const CURATED_ORDER = [
  'jardin-de-infantes-1',
  'centro-cultural-libertador',
  'curvas-conicas',
  'jardin-barracas-2',
  'vivienda-interes-social',
  'navarro-3430',
  'proyecto-nexo-1',
  'proyecto-nexo-2',
  'proyecto-fader',
  'edificio-calderon',
];

const LAYOUT_BY_SLUG = {
  'jardin-de-infantes-1': { col: 'lg:col-span-7', aspect: 'aspect-[4/3]', theme: 'light' },
  'centro-cultural-libertador': { col: 'lg:col-span-5', aspect: 'aspect-[4/5]', theme: 'dark' },
  'curvas-conicas': { col: 'lg:col-span-5', aspect: 'aspect-[4/5]', theme: 'dark' },
  'jardin-barracas-2': { col: 'lg:col-span-7', aspect: 'aspect-[4/3]', theme: 'light' },
  'vivienda-interes-social': { col: 'lg:col-span-6', aspect: 'aspect-[4/3]', theme: 'light' },
  'navarro-3430': { col: 'lg:col-span-6', aspect: 'aspect-[4/3]', theme: 'dark' },
  'proyecto-nexo-1': { col: 'lg:col-span-6', aspect: 'aspect-[4/3]', theme: 'dark' },
  'proyecto-nexo-2': { col: 'lg:col-span-6', aspect: 'aspect-[4/3]', theme: 'light' },
  'proyecto-fader': { col: 'lg:col-span-7', aspect: 'aspect-[3/2]', theme: 'light' },
  'edificio-calderon': { col: 'lg:col-span-5', aspect: 'aspect-[4/3.6]', theme: 'dark' },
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

function getSlotForPost(post, idx, isAll) {
  const base = LAYOUT_BY_SLUG[post.slug];
  if (isAll && base) {
    return base;
  }
  // En filtros específicos: respetar proporción real (vertical vs apaisada) e intercalar claro/oscuro
  const isVertical =
    post.slug === 'centro-cultural-libertador' || post.slug === 'curvas-conicas';
  return {
    col: isVertical ? 'lg:col-span-5' : 'lg:col-span-6',
    aspect: isVertical ? 'aspect-[4/5]' : 'aspect-[4/3]',
    theme: idx % 2 === 0 ? 'light' : 'dark',
  };
}

/**
 * Tarjeta experimental ordenada con marco intercalado blanco/negro:
 * - Previsualización liviana por crossfade CSS puro a la 2.ª lámina al pasar el mouse
 *   (cero re-renders en mousemove, cero descargas masivas, cero trabas al hacer clic).
 */
function ExperimentalCard({ post, index, slot, onSelectPost }) {
  const [hoverArmed, setHoverArmed] = useState(false);

  const primarySrc = asset(post.coverImage || post.images[0]);
  const secondaryRaw = post.images.find((img) => img !== (post.coverImage || post.images[0]));
  const secondarySrc = secondaryRaw ? asset(secondaryRaw) : null;

  const primarySection = formatShortSection(getPostSections(post)[0] || '');
  const orderNumber = String(index + 1).padStart(2, '0');
  const isDark = slot.theme === 'dark';

  return (
    <div className={`col-span-12 ${slot.col}`}>
      <button
        type="button"
        onClick={() => onSelectPost(post)}
        onMouseEnter={() => {
          if (secondarySrc && !hoverArmed) setHoverArmed(true);
        }}
        className="group w-full h-full text-left bg-transparent border-0 p-0 cursor-pointer flex flex-col"
      >
        {/* Cabecera numérica ordenada */}
        <div className="flex items-baseline justify-between gap-4 mb-2 px-1">
          <span className="font-light text-[clamp(1.4rem,2.2vw,2rem)] leading-none tracking-[-0.04em] text-black/25 group-hover:text-[#0E0E10] transition-colors duration-200 tabular-nums">
            {orderNumber}
          </span>
          <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--accent)]">
            {primarySection}
          </span>
        </div>

        {/* Marco intercalado: Blanco vidrio (light) o Negro obsidiana (dark) */}
        <div
          className={`flex-1 flex flex-col rounded-[22px] p-2.5 transition-all duration-300 ease-out group-hover:-translate-y-1 ${
            isDark
              ? 'bg-[#0E0E10] text-white border border-black/20 shadow-[0_18px_44px_rgba(14,14,16,0.16)] group-hover:shadow-[0_24px_56px_rgba(14,14,16,0.26)]'
              : 'glass-panel text-[#0E0E10] group-hover:shadow-[0_22px_50px_rgba(14,14,16,0.11)]'
          }`}
        >
          <div
            className={`relative w-full overflow-hidden rounded-[15px] ${slot.aspect} ${
              isDark ? 'bg-[#18181D]' : 'bg-[var(--surface-subtle)]'
            }`}
          >
            {/* Imagen principal */}
            <img
              src={primarySrc}
              alt={post.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center block transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Segunda lámina en crossfade CSS puro (se carga solo al hacer hover, sin trabar el click) */}
            {secondarySrc && hoverArmed && (
              <img
                src={secondarySrc}
                alt=""
                aria-hidden="true"
                decoding="async"
                className="hidden lg:block absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out pointer-events-none"
              />
            )}
          </div>

          {/* Pie de obra */}
          <div className="pt-3.5 pb-1 px-2 flex items-center justify-between gap-4">
            <h3
              className={`m-0 font-semibold text-[14.5px] sm:text-[16px] tracking-[-0.015em] leading-snug transition-transform duration-300 group-hover:translate-x-1 ${
                isDark ? 'text-white' : 'text-[#0E0E10]'
              }`}
            >
              {post.title}
            </h3>

            <span
              className={`inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.14em] uppercase shrink-0 transition-colors ${
                isDark
                  ? 'text-white/55 group-hover:text-white'
                  : 'text-[var(--accent)] group-hover:text-[#0E0E10]'
              }`}
            >
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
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

      {/* Muestra Experimental Ordenada o Índice sin preview */}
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
              slot={getSlotForPost(post, idx, activeFilter === 'TODO')}
              onSelectPost={onSelectPost}
            />
          ))}
        </div>
      )}
    </section>
  );
}

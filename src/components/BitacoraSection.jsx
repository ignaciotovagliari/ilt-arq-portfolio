import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Carrusel 3D en abanico estilo Krea con avance automático suave (3.5s)
 * que se pausa al pasar el cursor o tocar en mobile.
 */
export function BitacoraSection({ highlights, onOpenStory }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(null);

  const total = highlights?.length || 0;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (total <= 1 || paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 3500);

    return () => clearInterval(id);
  }, [total, paused]);

  if (!highlights || total === 0) {
    return null;
  }

  const safeIndex = ((activeIndex % total) + total) % total;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getOffset = (idx) => {
    let diff = idx - safeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleTouchStart = (e) => {
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      touchStartX.current = null;
      if (dx > 40) prev();
      else if (dx < -40) next();
    }
    setPaused(false);
  };

  return (
    <section
      id="bitacora"
      aria-label="Bitácora"
      className="page-wrap pb-16 sm:pb-24 scroll-mt-20"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="w-full rounded-[28px] sm:rounded-[36px] obsidian-stage text-white border border-white/10 px-5 sm:px-10 lg:px-14 py-10 sm:py-14 overflow-hidden shadow-[0_24px_64px_rgba(14,14,16,0.18)]"
      >
        {/* Cabecera + controles de vidrio */}
        <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2 className="m-0 text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold tracking-[-0.025em] text-white">
              Bitácora
            </h2>
            <p className="mt-1 mb-0 text-[12px] font-light text-white/55">
              Historias y registro de proceso
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Historia anterior"
              className="w-10 h-10 rounded-full glass-dark hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Historia siguiente"
              className="w-10 h-10 rounded-full glass-dark hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Escenario 3D Coverflow */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative h-[330px] sm:h-[400px] flex items-center justify-center select-none"
          style={{ perspective: '1200px' }}
        >
          {highlights.map((item, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            if (abs > 2) return null;

            const isCenter = offset === 0;
            const translateX = offset * (isMobile ? 118 : 195);
            const translateZ = isCenter ? 0 : abs === 1 ? -115 : -230;
            const rotateY = offset * -18;
            const scale = isCenter ? 1 : abs === 1 ? 0.85 : 0.7;
            const opacity = isCenter ? 1 : abs === 1 ? 0.62 : 0.28;
            const zIndex = 30 - abs * 10;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => (isCenter ? onOpenStory(item) : setActiveIndex(idx))}
                aria-label={isCenter ? `Abrir historia ${item.title}` : `Centrar ${item.title}`}
                className="group absolute w-[210px] sm:w-[255px] aspect-[4/5] rounded-[22px] overflow-hidden bg-[#18181D] border p-0 text-left cursor-pointer will-change-transform"
                style={{
                  transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  borderColor: isCenter ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.1)',
                  boxShadow: isCenter
                    ? '0 26px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.12) inset'
                    : '0 14px 30px rgba(0,0,0,0.4)',
                  transition:
                    'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms ease, border-color 250ms ease',
                }}
              >
                <img
                  src={item.coverUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover object-center block transition-all duration-500 ${
                    isCenter ? 'grayscale-0 group-hover:scale-[1.03]' : 'grayscale'
                  }`}
                />

                {/* Barra inferior de alto contraste (legible incluso sobre fotos blancas) */}
                <div className="absolute inset-x-2.5 bottom-2.5 px-3 py-2 rounded-2xl bg-[#0E0E10]/88 backdrop-blur-md border border-white/15 shadow-[0_8px_22px_rgba(0,0,0,0.45)] flex items-center justify-between gap-2">
                  <span className="font-semibold text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-white truncate">
                    {item.title}
                  </span>
                  {isCenter && (
                    <span className="px-2 py-0.5 rounded-full bg-white text-[#0E0E10] text-[9px] font-semibold tracking-[0.12em] uppercase shrink-0">
                      Ver ↗
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Puntos indicadores */}
        <div className="mt-7 flex items-center justify-center gap-1.5">
          {highlights.map((item, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ir a ${item.title}`}
                className={`h-1.5 rounded-full border-0 p-0 cursor-pointer transition-all duration-300 ${
                  active ? 'w-6 bg-white' : 'w-1.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

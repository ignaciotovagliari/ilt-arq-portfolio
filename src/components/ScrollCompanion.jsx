import React, { useEffect, useRef, useState } from 'react';

const SECTIONS = [
  { id: 'portada', label: 'Portada' },
  { id: 'proyectos', label: 'Obras' },
  { id: 'bitacora', label: 'Bitácora' },
  { id: 'krea3d', label: 'Krea 3D' },
];

/**
 * Acompañante creativo de scroll arquitectónico:
 * 1. Plano de proyección ortogonal + lámina translúcida en perspectiva que se desplaza al scrollear.
 * 2. Cota de nivel arquitectónica flotante en vidrio esmerilado (abajo a la derecha):
 *    el símbolo real de nivelación (círculo en 4 cuadrantes) rota en vivo con el scroll
 *    y actualiza la cota en metros (N +0.00 m → N -12.00 m) junto a la sección activa.
 */
export function ScrollCompanion({ isSubView = false }) {
  const [ratio, setRatio] = useState(0);
  const [activeLabel, setActiveLabel] = useState('Portada');
  const planeRef = useRef(null);
  const lineHRef = useRef(null);
  const datumRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const r = Math.max(0, Math.min(1, scrollY / maxScroll));
      setRatio(r);

      // Movimiento arquitectónico sutil de planos y líneas de proyección
      if (planeRef.current) {
        const y = (r * -90 + 30).toFixed(1);
        const rot = (-12 + r * 24).toFixed(2);
        planeRef.current.style.transform = `translate3d(0, ${y}px, 0) rotate(${rot}deg)`;
      }
      if (lineHRef.current) {
        const yPct = (18 + r * 64).toFixed(2);
        lineHRef.current.style.transform = `translate3d(0, ${yPct}vh, 0)`;
      }
      if (datumRef.current) {
        datumRef.current.style.transform = `rotate(${(r * 360).toFixed(1)}deg)`;
      }

      if (!isSubView) {
        let label = 'Portada';
        for (const sec of SECTIONS) {
          const el = document.getElementById(sec.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.42) {
              label = sec.label;
            }
          }
        }
        setActiveLabel(label);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isSubView]);

  const elevationMeters = (ratio * 12).toFixed(2);
  const elevationText = ratio < 0.01 ? 'N ±0.00 m' : `N -${elevationMeters} m`;

  const handleDatumClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Ejes de proyección y plano arquitectónico translúcido vinculados al scroll */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      >
        {/* Línea guía horizontal que desciende al ritmo de lectura */}
        <div
          ref={lineHRef}
          className="absolute top-0 left-0 right-0 h-px bg-black/[0.05] will-change-transform"
        />

        {/* Plano geométrico translúcido que rota suavemente al scrollear */}
        <div
          ref={planeRef}
          className="hidden md:block absolute top-[28%] right-[-4%] w-[460px] h-[460px] rounded-[40px] border border-black/[0.06] bg-white/30 backdrop-blur-[2px] will-change-transform"
        />
      </div>

      {/* Cota de nivel arquitectónica interactiva en vidrio esmerilado (esquina inferior derecha) */}
      {!isSubView && (
        <button
          type="button"
          onClick={handleDatumClick}
          title="Volver al nivel ±0.00 (Portada)"
          aria-label={`Nivel actual ${elevationText} — ${activeLabel}. Clic para volver arriba.`}
          className={`hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-3 pl-2.5 pr-4 py-2 rounded-full glass-panel hover:bg-white transition-all duration-300 cursor-pointer ${
            ratio > 0.03
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          {/* Símbolo técnico real de cota de nivel arquitectónica que rota con el scroll */}
          <svg
            ref={datumRef}
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 will-change-transform"
          >
            <circle cx="12" cy="12" r="9" stroke="#0E0E10" strokeWidth="1.25" />
            <path d="M12 3 A9 9 0 0 1 21 12 L12 12 Z" fill="#0E0E10" />
            <path d="M12 21 A9 9 0 0 1 3 12 L12 12 Z" fill="#0E0E10" />
            <line x1="12" y1="0.5" x2="12" y2="23.5" stroke="#0E0E10" strokeWidth="1" />
            <line x1="0.5" y1="12" x2="23.5" y2="12" stroke="#0E0E10" strokeWidth="1" />
          </svg>

          <div className="flex flex-col items-start leading-tight">
            <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#0E0E10] tabular-nums">
              {elevationText}
            </span>
            <span className="text-[9px] font-medium tracking-[0.16em] uppercase text-[var(--accent)]">
              {activeLabel}
            </span>
          </div>
        </button>
      )}
    </>
  );
}

import React, { useEffect, useRef, useState } from 'react';

const SECTIONS = [
  { id: 'portada', label: 'Inicio' },
  { id: 'proyectos', label: 'Obras' },
  { id: 'bitacora', label: 'Bitácora' },
  { id: 'krea3d', label: 'Krea 3D' },
];

/**
 * Acompañante arquitectónico al scrollear:
 * 1. Fondo atmosférico sutil con planos monocromáticos que se desplazan suavemente con el scroll
 *    (da profundidad real a los efectos de vidrio esmerilado).
 * 2. Barra vertical flotante de vidrio en el borde derecho (desktop) con progreso y salto rápido.
 */
export function ScrollCompanion({ isSubView = false }) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('portada');
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));
      setProgress(ratio);

      // Movimiento GPU suave de los planos ambientales al scrollear
      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translate3d(${(ratio * 60 - 30).toFixed(1)}px, ${(ratio * 140).toFixed(1)}px, 0)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translate3d(${(-ratio * 70 + 35).toFixed(1)}px, ${(-ratio * 120).toFixed(1)}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(0, ${(ratio * -40).toFixed(1)}px, 0) rotate(${(ratio * 45).toFixed(1)}deg)`;
      }

      if (!isSubView) {
        let current = 'portada';
        for (const sec of SECTIONS) {
          const el = document.getElementById(sec.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.42) {
              current = sec.id;
            }
          }
        }
        setActiveId(current);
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

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Planos atmosféricos monocromáticos que acompañan el scroll (dan profundidad al vidrio) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      >
        <div
          ref={orb1Ref}
          className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(14,14,16,0.08) 0%, rgba(14,14,16,0) 70%)',
          }}
        />
        <div
          ref={orb2Ref}
          className="absolute bottom-[-120px] right-[-100px] w-[540px] h-[540px] rounded-full will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(115,115,123,0.11) 0%, rgba(115,115,123,0) 70%)',
          }}
        />
        <div
          ref={ringRef}
          className="hidden md:block absolute top-[22%] right-[6%] w-[340px] h-[340px] rounded-[48px] border border-black/[0.045] will-change-transform"
        />
      </div>

      {/* Indicador de progreso flotante de vidrio en desktop */}
      {!isSubView && (
        <aside
          aria-label="Progreso de lectura"
          className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 px-2.5 py-3.5 rounded-full glass-panel"
        >
          <div className="relative w-[3px] h-20 rounded-full bg-black/10 overflow-hidden">
            <div
              className="w-full rounded-full bg-[#0E0E10] transition-[height] duration-150 ease-out"
              style={{ height: `${Math.max(8, Math.round(progress * 100))}%` }}
            />
          </div>

          <div className="flex flex-col items-center gap-2 pt-0.5">
            {SECTIONS.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => jumpTo(sec.id)}
                  title={sec.label}
                  aria-label={`Ir a ${sec.label}`}
                  className={`rounded-full border-0 p-0 cursor-pointer transition-all duration-200 ${
                    isActive
                      ? 'w-2 h-2 bg-[#0E0E10] scale-110'
                      : 'w-1.5 h-1.5 bg-black/25 hover:bg-black/60'
                  }`}
                />
              );
            })}
          </div>

          <span className="text-[9px] font-medium tracking-[0.06em] text-[var(--accent)] tabular-nums">
            {String(Math.round(progress * 100)).padStart(2, '0')}
          </span>
        </aside>
      )}
    </>
  );
}

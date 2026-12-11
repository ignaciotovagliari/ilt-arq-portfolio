import React, { useEffect, useRef, useState } from 'react';

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-clickable]';

/**
 * Cursor técnico compacto (mira B&N no invasiva):
 * - Cruz ortogonal de 18px × 18px con 4 segmentos de 1px y hueco central de 4px.
 * - Color #FFFFFF + mix-blend-mode: difference (negro sobre blanco, blanco sobre negro/fotos).
 * - Al pasar sobre elementos clicables aparece un pickbox hueco de 14px × 14px (150ms).
 * - Activo únicamente en desktop (pointer: fine).
 */
export function CadCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const cursorRef = useRef(null);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const updateMatch = () => setEnabled(mq.matches);
    updateMatch();
    mq.addEventListener?.('change', updateMatch);
    return () => mq.removeEventListener?.('change', updateMatch);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x - 9}px, ${y - 9}px, 0)`;
      }

      const target = e.target;
      const isClickable = Boolean(target?.closest?.(CLICKABLE_SELECTOR));
      if (isClickable !== hoveringRef.current) {
        hoveringRef.current = isClickable;
        setHovering(isClickable);
      }

      setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[100] pointer-events-none will-change-transform"
      style={{
        width: '18px',
        height: '18px',
        mixBlendMode: 'difference',
        visibility: visible ? 'visible' : 'hidden',
        transform: 'translate3d(-100px, -100px, 0)',
      }}
    >
      {/* 4 segmentos ortogonales de 1px (7px cada uno + hueco central de 4px = 18px) */}
      <span
        className="absolute top-0 left-1/2 -translate-x-1/2 bg-white"
        style={{ width: '1px', height: '7px' }}
      />
      <span
        className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-white"
        style={{ width: '1px', height: '7px' }}
      />
      <span
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white"
        style={{ height: '1px', width: '7px' }}
      />
      <span
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white"
        style={{ height: '1px', width: '7px' }}
      />

      {/* Pickbox hueco 14px × 14px en hover sobre proyectos/links (transición seca 150ms) */}
      <span
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white transition-opacity duration-150 ${
          hovering ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ width: '14px', height: '14px' }}
      />
    </div>
  );
}

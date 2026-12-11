import React, { useEffect, useRef, useState } from 'react';

const CLICKABLE_SELECTOR = 'a, button, [role="button"], input, textarea, select, [data-clickable]';

/**
 * Cursor personalizado estilo AutoCAD (rojo #E61919):
 * dos ejes ortogonales de 1px de borde a borde + pickbox central hueco (8px -> 12px sobre clicables).
 * Activo únicamente en dispositivos con puntero fino (desktop).
 */
export function CadCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const vLineRef = useRef(null);
  const hLineRef = useRef(null);
  const boxRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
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

    const positionElements = (x, y, isHover) => {
      const half = isHover ? 6 : 4;
      if (vLineRef.current) {
        vLineRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
      }
      if (hLineRef.current) {
        hLineRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
      }
      if (boxRef.current) {
        boxRef.current.style.transform = `translate3d(${x - half}px, ${y - half}px, 0)`;
      }
    };

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      posRef.current = { x, y };

      const target = e.target;
      const isClickable = Boolean(target?.closest?.(CLICKABLE_SELECTOR));
      if (isClickable !== hoveringRef.current) {
        hoveringRef.current = isClickable;
        setHovering(isClickable);
      }

      positionElements(x, y, isClickable);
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

  useEffect(() => {
    if (!enabled || !boxRef.current) return;
    const { x, y } = posRef.current;
    const half = hovering ? 6 : 4;
    boxRef.current.style.transform = `translate3d(${x - half}px, ${y - half}px, 0)`;
  }, [hovering, enabled]);

  if (!enabled) return null;

  const opacityClass = visible ? 'opacity-100' : 'opacity-0';

  return (
    <div aria-hidden="true" className={`fixed inset-0 z-[100] pointer-events-none ${opacityClass}`}>
      {/* Eje Y vertical 1px de borde a borde */}
      <div
        ref={vLineRef}
        className="fixed top-0 left-0 w-px h-screen bg-[#E61919]/80 will-change-transform"
        style={{ transform: 'translate3d(-100px, 0, 0)' }}
      />

      {/* Eje X horizontal 1px de borde a borde */}
      <div
        ref={hLineRef}
        className="fixed top-0 left-0 h-px w-screen bg-[#E61919]/80 will-change-transform"
        style={{ transform: 'translate3d(0, -100px, 0)' }}
      />

      {/* Pickbox central hueco: 8px x 8px -> 12px x 12px en elementos clicables */}
      <div
        ref={boxRef}
        className="fixed top-0 left-0 border border-[#E61919] bg-transparent will-change-transform transition-[width,height] duration-100"
        style={{
          width: hovering ? '12px' : '8px',
          height: hovering ? '12px' : '8px',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
    </div>
  );
}

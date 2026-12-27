import React, { useEffect, useRef, useState } from 'react';

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-clickable]';

/**
 * Puntero de estudio (Lusion / Melius):
 * - Activo solo en desktop (pointer: fine), sin ocultar el cursor nativo de forma invasiva
 * - Anillo flotante suave con inercia que se expande al pasar sobre elementos interactivos
 * - mix-blend-mode: difference para legibilidad automática sobre claro y oscuro
 */
export function CadCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const ringRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const target = e.target;
      const clickable = target instanceof Element && Boolean(target.closest(CLICKABLE_SELECTOR));
      setIsHovering(clickable);
    };

    const handleLeave = () => setVisible(false);

    rafId = requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[120] pointer-events-none"
      style={{
        opacity: visible ? 1 : 0,
        mixBlendMode: 'difference',
        willChange: 'transform',
        transition: 'opacity 180ms ease',
      }}
    >
      <div
        className="rounded-full border border-white -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out"
        style={{
          width: isHovering ? 42 : 22,
          height: isHovering ? 42 : 22,
          backgroundColor: isHovering ? 'rgba(255,255,255,0.12)' : 'transparent',
        }}
      />
    </div>
  );
}

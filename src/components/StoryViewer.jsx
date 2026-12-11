import React, { useCallback, useEffect, useRef, useState } from 'react';

const IMAGE_DURATION_MS = 4500;
const HOLD_THRESHOLD_MS = 180;

export function StoryViewer({
  highlights,
  activeHighlightIndex,
  onChangeHighlight,
  onClose,
}) {
  const highlight = highlights[activeHighlightIndex];
  const [slideIndex, setSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);

  const videoRef = useRef(null);
  const rafRef = useRef(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef(null);

  const holdTimerRef = useRef(null);
  const didHoldRef = useRef(false);
  const pointerStartRef = useRef({ x: 0, y: 0 });
  const stageRef = useRef(null);

  const slide = highlight?.slides?.[slideIndex] || null;

  // Reset al cambiar de destacada
  useEffect(() => {
    setSlideIndex(0);
    setProgress(0);
    elapsedRef.current = 0;
    lastTickRef.current = null;
  }, [activeHighlightIndex]);

  // Reset de progreso al cambiar de slide
  useEffect(() => {
    setProgress(0);
    elapsedRef.current = 0;
    lastTickRef.current = null;
  }, [slideIndex, highlight?.id]);

  // Bloquear scroll de fondo mientras está abierto el visor
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleNext = useCallback(() => {
    if (!highlight) return;
    if (slideIndex < highlight.slides.length - 1) {
      setSlideIndex((i) => i + 1);
    } else if (activeHighlightIndex < highlights.length - 1) {
      onChangeHighlight(activeHighlightIndex + 1);
    } else {
      onClose();
    }
  }, [highlight, slideIndex, activeHighlightIndex, highlights.length, onChangeHighlight, onClose]);

  const handlePrev = useCallback(() => {
    if (!highlight) return;
    if (slideIndex > 0) {
      setSlideIndex((i) => i - 1);
    } else if (activeHighlightIndex > 0) {
      onChangeHighlight(activeHighlightIndex - 1);
    } else {
      setProgress(0);
      elapsedRef.current = 0;
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
      }
    }
  }, [highlight, slideIndex, activeHighlightIndex, onChangeHighlight]);

  // Avance automático en imágenes (4.5s) con soporte de pausa
  useEffect(() => {
    if (!slide || slide.type !== 'image' || paused) {
      lastTickRef.current = null;
      return;
    }

    const tick = (now) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      elapsedRef.current += delta;

      const pct = Math.min(1, elapsedRef.current / IMAGE_DURATION_MS);
      setProgress(pct);

      if (pct >= 1) {
        handleNext();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [slide, paused, handleNext]);

  // Sincronizar pausa/play y sonido en videos
  useEffect(() => {
    const video = videoRef.current;
    if (!video || slide?.type !== 'video') return;
    video.muted = muted;
    if (paused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [paused, muted, slide]);

  // Atajos de teclado (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  const handlePointerDown = (e) => {
    // Ignorar si se tocó un botón del encabezado (SONIDO / CERRAR)
    if (e.target.closest('button')) return;

    didHoldRef.current = false;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };

    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    holdTimerRef.current = setTimeout(() => {
      didHoldRef.current = true;
      setPaused(true);
    }, HOLD_THRESHOLD_MS);
  };

  const handlePointerUp = (e) => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    if (didHoldRef.current) {
      didHoldRef.current = false;
      setPaused(false);
      return;
    }

    if (e.target.closest('button')) return;

    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const relX = e.clientX - rect.left;

    if (relX < rect.width / 3) {
      handlePrev();
    } else {
      handleNext();
    }
  };

  const handlePointerCancel = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    didHoldRef.current = false;
    setPaused(false);
  };

  if (!highlight || !slide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Bitácora: ${highlight.title}`}
      className="fixed inset-0 z-50 bg-[#0E0E10] text-white flex items-center justify-center select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Marco vertical 9:16 centrado en desktop con borde 1px y pantalla completa en mobile */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerCancel}
        onContextMenu={(e) => e.preventDefault()}
        className="relative w-full h-[100dvh] sm:h-[88dvh] sm:max-h-[820px] sm:w-auto sm:aspect-[9/16] bg-[#0E0E10] sm:border sm:border-white/25 overflow-hidden flex items-center justify-center"
      >
        {/* Contenido multimedia (imagen o video) */}
        {slide.type === 'video' ? (
          <video
            key={slide.id}
            ref={videoRef}
            src={slide.url}
            poster={slide.posterUrl}
            autoPlay
            playsInline
            muted={muted}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (v.duration && Number.isFinite(v.duration)) {
                setProgress(Math.min(1, v.currentTime / v.duration));
              }
            }}
            onEnded={handleNext}
            className="w-full h-full object-contain block pointer-events-none"
          />
        ) : (
          <img
            key={slide.id}
            src={slide.url}
            alt={`${highlight.title} — ${slideIndex + 1}`}
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-contain block pointer-events-none"
          />
        )}

        {/* Capa superior: barras de progreso de 2px + título + controles */}
        <div className="absolute top-0 left-0 right-0 z-10 p-3 bg-[#0E0E10]/70">
          {/* Barras horizontales ultrafinas de 2px */}
          <div className="flex items-center gap-1 w-full">
            {highlight.slides.map((s, idx) => {
              const fillPct =
                idx < slideIndex ? 100 : idx === slideIndex ? progress * 100 : 0;
              return (
                <div
                  key={s.id}
                  className="flex-1 h-[2px] bg-white/25 overflow-hidden"
                >
                  <div
                    className="h-full bg-white"
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Título + botones SONIDO/MUTE y ✕ CERRAR */}
          <div className="mt-2.5 flex items-center justify-between gap-3">
            <span className="font-medium text-[10px] tracking-[0.18em] uppercase text-white truncate">
              {highlight.title}
            </span>

            <div className="flex items-center gap-3 shrink-0">
              {slide.type === 'video' && (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  className="font-medium text-[10px] tracking-[0.18em] uppercase text-white/80 hover:text-white bg-transparent border border-white/40 px-2 py-0.5 cursor-pointer"
                >
                  {muted ? 'MUTE' : 'SONIDO'}
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="font-medium text-[10px] tracking-[0.18em] uppercase text-white/80 hover:text-white bg-transparent border-0 p-0 cursor-pointer"
              >
                ✕ CERRAR
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

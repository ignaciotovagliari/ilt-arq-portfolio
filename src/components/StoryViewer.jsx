import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';

const AUTO_ADVANCE_MS = 5000;

/**
 * Visor editorial fluido para Historias de Bitácora:
 * - Cero re-renders por frame (sin requestAnimationFrame en React)
 * - Precarga automática de las próximas 2 slides para transición instantánea
 * - Formato galería de estudio con vidrio esmerilado + tira de miniaturas abajo
 */
export function StoryViewer({
  highlights,
  activeHighlightIndex,
  onChangeHighlight,
  onClose,
}) {
  const highlight = highlights[activeHighlightIndex];
  const [slideIndex, setSlideIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);
  const touchStartX = useRef(null);

  const slides = highlight?.slides || [];
  const slide = slides[slideIndex] || null;

  // Reset al cambiar de colección
  useEffect(() => {
    setSlideIndex(0);
    setLoaded(false);
  }, [activeHighlightIndex]);

  // Reset de estado de carga al cambiar de slide
  useEffect(() => {
    setLoaded(false);
  }, [slide?.id]);

  // Precargar las próximas 2 imágenes para evitar trabas
  useEffect(() => {
    if (!slides.length) return;
    const toPreload = [slides[slideIndex + 1], slides[slideIndex + 2]].filter(
      (s) => s && s.type === 'image' && s.url
    );
    toPreload.forEach((s) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = s.url;
    });
  }, [slides, slideIndex]);

  // Bloquear scroll de fondo
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleNext = useCallback(() => {
    if (!highlight) return;
    if (slideIndex < slides.length - 1) {
      setSlideIndex((i) => i + 1);
    } else if (activeHighlightIndex < highlights.length - 1) {
      onChangeHighlight(activeHighlightIndex + 1);
    } else {
      onClose();
    }
  }, [highlight, slideIndex, slides.length, activeHighlightIndex, highlights.length, onChangeHighlight, onClose]);

  const handlePrev = useCallback(() => {
    if (!highlight) return;
    if (slideIndex > 0) {
      setSlideIndex((i) => i - 1);
    } else if (activeHighlightIndex > 0) {
      onChangeHighlight(activeHighlightIndex - 1);
    }
  }, [highlight, slideIndex, activeHighlightIndex, onChangeHighlight]);

  // Auto-avance limpio con setTimeout solo después de que la imagen cargó
  useEffect(() => {
    if (!autoPlay || !slide || slide.type !== 'image' || !loaded) return;
    const timer = setTimeout(handleNext, AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [autoPlay, slide, loaded, handleNext]);

  // Sincronizar video
  useEffect(() => {
    const v = videoRef.current;
    if (!v || slide?.type !== 'video') return;
    v.muted = muted;
    if (autoPlay) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [autoPlay, muted, slide]);

  // Teclado
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setAutoPlay((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, onClose]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx > 45) handlePrev();
    else if (dx < -45) handleNext();
  };

  if (!highlight || !slide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Bitácora: ${highlight.title}`}
      className="fixed inset-0 z-[100] bg-[#0B0B0E]/92 backdrop-blur-2xl text-white flex flex-col justify-between p-3 sm:p-6 select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Barra superior de vidrio */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-full glass-dark">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-semibold text-[11px] tracking-[0.16em] uppercase text-white truncate">
            {highlight.title}
          </span>
          <span className="text-[10px] font-medium tracking-[0.12em] text-white/55 tabular-nums shrink-0">
            {String(slideIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            aria-label={autoPlay ? 'Pausar' : 'Reproducir'}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border-0 cursor-pointer transition-colors"
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>

          {slide.type === 'video' && (
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Activar sonido' : 'Silenciar'}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border-0 cursor-pointer transition-colors"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar visor"
            className="w-8 h-8 rounded-full bg-white text-[#0E0E10] hover:bg-white/90 flex items-center justify-center border-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Escenario central fluido */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex-1 min-h-0 w-full max-w-5xl mx-auto my-4 flex items-center justify-center"
      >
        {/* Flecha izquierda */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Anterior"
          className="hidden sm:flex absolute left-0 z-20 w-11 h-11 rounded-full glass-dark hover:bg-white/20 text-white items-center justify-center cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Contenedor multimedia */}
        <div className="relative h-full w-full sm:px-16 flex items-center justify-center">
          {!loaded && (
            <div
              aria-hidden="true"
              className="absolute w-10 h-10 rounded-full border-2 border-white/20 border-t-white animate-spin"
            />
          )}

          {slide.type === 'video' ? (
            <video
              key={slide.id}
              ref={videoRef}
              src={slide.url}
              poster={slide.posterUrl}
              autoPlay
              playsInline
              muted={muted}
              onLoadedData={() => setLoaded(true)}
              onEnded={handleNext}
              className={`max-h-full max-w-full rounded-2xl object-contain shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-opacity duration-300 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <img
              key={slide.id}
              src={slide.url}
              alt={`${highlight.title} — ${slideIndex + 1}`}
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onError={() => setLoaded(true)}
              draggable={false}
              className={`max-h-full max-w-full rounded-2xl object-contain shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-opacity duration-300 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Flecha derecha */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Siguiente"
          className="hidden sm:flex absolute right-0 z-20 w-11 h-11 rounded-full glass-dark hover:bg-white/20 text-white items-center justify-center cursor-pointer transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Tira inferior interactiva de miniaturas */}
      <div className="max-w-5xl w-full mx-auto overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-center gap-2 w-max mx-auto py-1">
          {slides.map((s, idx) => {
            const isActive = idx === slideIndex;
            const thumb = s.type === 'video' ? s.posterUrl : s.url;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Ver slide ${idx + 1}`}
                className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border p-0 cursor-pointer transition-all duration-200 shrink-0 ${
                  isActive
                    ? 'border-white scale-105 opacity-100'
                    : 'border-white/15 opacity-45 hover:opacity-80'
                }`}
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                ) : (
                  <span className="w-full h-full bg-white/10 flex items-center justify-center text-[9px] text-white">
                    {idx + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

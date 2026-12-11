import React, { useEffect } from 'react';

export function Lightbox({ images, title, currentIndex, onClose, onChangeIndex }) {
  const src = images?.[currentIndex];

  useEffect(() => {
    if (!src) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + images.length) % images.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [src, currentIndex, images, onClose, onChangeIndex]);

  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#1A1A1E] text-white flex flex-col justify-between p-6 sm:p-10"
    >
      {/* Top minimal controls */}
      <div className="flex items-center justify-between">
        <span className="font-light text-[11px] tracking-[0.2em] uppercase text-white/60">
          {currentIndex + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="font-light text-[11px] tracking-[0.2em] uppercase text-white/75 hover:text-white bg-transparent border-0 p-0 cursor-pointer transition-colors duration-200"
        >
          CERRAR
        </button>
      </div>

      {/* Imagen centrada sin marcos */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="flex-1 flex items-center justify-center overflow-hidden py-6"
      >
        <img
          src={src}
          alt={`${title} — ${currentIndex + 1}`}
          className="max-h-[82vh] max-w-full object-contain select-none"
        />
      </div>

      {/* Bottom minimal prev/next */}
      {images.length > 1 && (
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
            className="font-light text-[11px] tracking-[0.2em] uppercase text-white/70 hover:text-white bg-transparent border-0 p-0 cursor-pointer transition-colors duration-200"
          >
            ← ANTERIOR
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
            className="font-light text-[11px] tracking-[0.2em] uppercase text-white/70 hover:text-white bg-transparent border-0 p-0 cursor-pointer transition-colors duration-200"
          >
            SIGUIENTE →
          </button>
        </div>
      )}
    </div>
  );
}

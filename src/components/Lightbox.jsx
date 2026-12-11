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
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#EAEAEA] flex items-center justify-center p-4 sm:p-10 cursor-pointer"
    >
      <img
        src={src}
        alt={`${title} — ${currentIndex + 1}`}
        className="max-h-full max-w-full object-contain select-none"
      />
    </div>
  );
}

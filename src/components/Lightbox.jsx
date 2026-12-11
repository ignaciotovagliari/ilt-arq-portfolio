import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

export function Lightbox({ items, currentIndex, onClose, onChangeIndex }) {
  const [zoom, setZoom] = useState(1);
  const [darkBg, setDarkBg] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const item = items?.[currentIndex];

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [currentIndex]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + items.length) % items.length);
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)));
      if (e.key === '-') setZoom((z) => Math.max(1, +(z - 0.5).toFixed(2)));
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, currentIndex, items, onClose, onChangeIndex]);

  if (!item) return null;

  const zoomIn = () => setZoom((z) => Math.min(3, +(z + 0.5).toFixed(2)));
  const zoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, +(z - 0.5).toFixed(2));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (zoom <= 1) return;
    setDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setDragging(false);

  const bgClass = darkBg ? 'bg-[#1A1A1E] text-white' : 'bg-[#F7F7F7] text-[#1A1A1E]';
  const borderClass = darkBg ? 'border-white/25' : 'border-[#CCCCCC]';
  const btnClass = darkBg
    ? 'border-white/40 text-white hover:bg-white hover:text-[#1A1A1E]'
    : 'border-[#1A1A1E] text-[#1A1A1E] hover:bg-[#1A1A1E] hover:text-white';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      className={`fixed inset-0 z-50 flex flex-col ${bgClass}`}
    >
      {/* Barra superior del Lightbox */}
      <div className={`flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b ${borderClass}`}>
        <div className="flex items-center gap-4">
          <span className="tech-label">
            {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <span className="tech-label opacity-70 hidden sm:inline">{item.type}</span>
        </div>

        {/* Controles de zoom y fondo */}
        <div className="flex flex-wrap items-center gap-2">
          <div className={`inline-flex items-center border ${darkBg ? 'border-white/40' : 'border-[#1A1A1E]'}`}>
            <button
              type="button"
              onClick={zoomOut}
              aria-label="Alejar"
              className={`px-2.5 py-1.5 cursor-pointer transition-colors duration-150 ${btnClass} border-0`}
            >
              <ZoomOut size={14} />
            </button>
            <span className="tech-label px-2.5 select-none">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={zoomIn}
              aria-label="Acercar"
              className={`px-2.5 py-1.5 cursor-pointer transition-colors duration-150 ${btnClass} border-0`}
            >
              <ZoomIn size={14} />
            </button>
            <button
              type="button"
              onClick={resetZoom}
              aria-label="Restablecer zoom"
              className={`px-2.5 py-1.5 cursor-pointer transition-colors duration-150 ${btnClass} border-0 border-l ${borderClass}`}
            >
              <RotateCcw size={13} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDarkBg((prev) => !prev)}
            className={`tech-label border px-3 py-1.5 cursor-pointer transition-colors duration-150 ${btnClass}`}
          >
            {darkBg ? 'Fondo Blanco' : 'Fondo Negro'}
          </button>

          <button
            type="button"
            onClick={onClose}
            className={`tech-label inline-flex items-center gap-1 border px-3 py-1.5 cursor-pointer transition-colors duration-150 ${btnClass}`}
          >
            Cerrar <X size={13} />
          </button>
        </div>
      </div>

      {/* Área de visualización con zoom y arrastre */}
      <div
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={`relative flex-1 overflow-hidden flex items-center justify-center p-4 sm:p-10 select-none ${
          zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget && zoom === 1) zoomIn();
        }}
      >
        <img
          src={item.url || item.src}
          alt={item.caption}
          draggable={false}
          onClick={() => {
            if (zoom === 1) zoomIn();
          }}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transition: dragging ? 'none' : 'transform 150ms ease',
          }}
          className="max-h-full max-w-full object-contain"
        />

        {items.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Imagen anterior"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((currentIndex - 1 + items.length) % items.length);
              }}
              className={`absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 border p-2.5 cursor-pointer transition-colors duration-150 ${btnClass} ${
                darkBg ? 'bg-[#1A1A1E]' : 'bg-[#F7F7F7]'
              }`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Imagen siguiente"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((currentIndex + 1) % items.length);
              }}
              className={`absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 border p-2.5 cursor-pointer transition-colors duration-150 ${btnClass} ${
                darkBg ? 'bg-[#1A1A1E]' : 'bg-[#F7F7F7]'
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Epígrafe inferior */}
      <div className={`px-4 sm:px-6 py-3.5 border-t ${borderClass} flex flex-wrap items-center justify-between gap-2`}>
        <span className="tech-label">{item.caption}</span>
        <span className="tech-label opacity-65">
          {zoom > 1 ? 'Arrastrá para recorrer el detalle' : 'Clic o + para hacer zoom'}
        </span>
      </div>
    </div>
  );
}

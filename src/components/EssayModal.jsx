import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export function EssayModal({ essay, onClose, onNavigate }) {
  useEffect(() => {
    if (!essay) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [essay, onClose, onNavigate]);

  if (!essay) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={essay.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[#222228]/60 overflow-y-auto p-4 sm:p-8 flex justify-center items-start"
    >
      <div className="w-full max-w-[820px] bg-white border border-[#222228] my-auto">
        <div className="sticky top-0 z-10 bg-white border-b border-[#D8D8DC] px-5 sm:px-7 py-3.5 flex items-center justify-between gap-4">
          <span className="tech-label text-[#222228]">
            {essay.series} · {essay.number} · {essay.published}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="tech-label inline-flex items-center gap-1.5 border border-[#222228] px-3 py-1.5 text-[#222228] hover:bg-[#222228] hover:text-white cursor-pointer transition-colors"
          >
            Cerrar <X size={13} />
          </button>
        </div>

        <article className="p-6 sm:p-10">
          <header className="pb-6 mb-6 border-b border-[#D8D8DC]">
            <span className="tech-label text-[#6E6E77]">
              {essay.location} · {essay.year}
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#222228] mt-2 mb-2">
              {essay.title}
            </h2>
            <p className="font-light tracking-[0.04em] text-sm sm:text-base text-[#6E6E77] m-0">
              {essay.lead}
            </p>
          </header>

          <blockquote className="pl-5 py-3 mb-7 border-l-2 border-[#222228] bg-[#F8F8FA] text-[15px] font-medium text-[#222228] leading-relaxed m-0">
            {essay.quote}
          </blockquote>

          <div className="flex flex-col gap-6">
            {essay.sections.map((sec) => (
              <section key={sec.heading}>
                <h3 className="font-semibold text-base text-[#222228] mb-2 m-0">{sec.heading}</h3>
                <p className="font-normal text-[14.5px] leading-[1.75] text-[#222228]/85 m-0">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {essay.keyFacts?.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#222228]">
              {essay.keyFacts.map((fact) => (
                <div key={fact.label}>
                  <div className="tech-label text-[#6E6E77]">{fact.label}</div>
                  <div className="text-[13px] font-normal text-[#222228] mt-1 tech-value">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>

        <div className="border-t border-[#D8D8DC] px-5 sm:px-7 py-3.5 flex items-center justify-between bg-white">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            className="tech-label inline-flex items-center gap-1.5 text-[#6E6E77] hover:text-[#222228] cursor-pointer"
          >
            <ArrowLeft size={13} /> Nota anterior
          </button>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            className="tech-label inline-flex items-center gap-1.5 text-[#6E6E77] hover:text-[#222228] cursor-pointer"
          >
            Siguiente nota <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

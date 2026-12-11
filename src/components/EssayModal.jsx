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
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={essay.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet modal-sheet--essay">
        <div className="modal-topbar">
          <span className="eyebrow">
            {essay.series} · {essay.number} · {essay.published}
          </span>
          <button type="button" className="modal-close" onClick={onClose}>
            Cerrar <X size={14} />
          </button>
        </div>

        <article className="modal-body">
          <header className="essay-reader-header">
            <span className="eyebrow">
              {essay.location} · {essay.year}
            </span>
            <h2 className="pipe-title essay-reader-title">
              <span className="pipe-prefix">|</span>
              {essay.title}
            </h2>
            <p className="essay-reader-lead">{essay.lead}</p>
          </header>

          <blockquote className="essay-reader-quote">{essay.quote}</blockquote>

          <div className="essay-sections">
            {essay.sections.map((sec) => (
              <section key={sec.heading}>
                <h3>{sec.heading}</h3>
                <p>{sec.body}</p>
              </section>
            ))}
          </div>

          {essay.keyFacts?.length > 0 && (
            <div className="essay-facts">
              {essay.keyFacts.map((fact) => (
                <div key={fact.label}>
                  <div className="ficha-label">{fact.label}</div>
                  <div className="ficha-value" style={{ marginTop: '0.25rem' }}>
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>

        <div className="modal-nav-footer">
          <button type="button" className="modal-nav-btn" onClick={() => onNavigate(-1)}>
            <ArrowLeft size={14} /> Lectura anterior
          </button>
          <button type="button" className="modal-nav-btn" onClick={() => onNavigate(1)}>
            Siguiente lectura <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

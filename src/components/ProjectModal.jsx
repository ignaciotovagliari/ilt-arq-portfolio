import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export function ProjectModal({ project, onClose, onNavigate }) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const mainImage = project.gallery?.[0] || { src: project.image, caption: project.subtitle };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-topbar">
          <span className="eyebrow">
            {project.code} · {project.categoryLabel} · {project.year}
          </span>
          <button type="button" className="modal-close" onClick={onClose}>
            Cerrar <X size={14} />
          </button>
        </div>

        <div className="modal-body">
          <h2 className="pipe-title section-title" style={{ marginBottom: '0.5rem' }}>
            <span className="pipe-prefix">|</span>
            {project.title}
          </h2>
          <p style={{ margin: '0 0 1.75rem', color: 'var(--ink-secondary)', fontSize: '1.02rem' }}>
            {project.subtitle}
          </p>

          <img className="modal-hero-img" src={mainImage.src} alt={project.title} />
          <p className="modal-img-caption">{mainImage.caption}</p>

          <div className="project-detail-grid">
            <aside className="ficha-list" aria-label="Ficha técnica">
              <div className="ficha-row">
                <span className="ficha-label">Ubicación</span>
                <span className="ficha-value">{project.location}</span>
              </div>
              <div className="ficha-row">
                <span className="ficha-label">Año</span>
                <span className="ficha-value">{project.year}</span>
              </div>
              <div className="ficha-row">
                <span className="ficha-label">Programa</span>
                <span className="ficha-value">{project.program}</span>
              </div>
              <div className="ficha-row">
                <span className="ficha-label">Escala</span>
                <span className="ficha-value">{project.scale}</span>
              </div>
              <div className="ficha-row">
                <span className="ficha-label">Contexto / Cátedra</span>
                <span className="ficha-value">{project.institution}</span>
              </div>
              {project.collaborators?.length > 0 && (
                <div className="ficha-row">
                  <span className="ficha-label">Colaboración</span>
                  <span className="ficha-value">{project.collaborators.join(', ')}</span>
                </div>
              )}
            </aside>

            <div>
              <span className="eyebrow" style={{ marginBottom: '0.9rem' }}>
                Memoria Descriptiva
              </span>
              <div className="about-body">
                {project.memoria.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {project.concepts?.length > 0 && (
                <div className="concept-tags">
                  {project.concepts.map((tag) => (
                    <span key={tag} className="concept-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="modal-nav-footer">
          <button type="button" className="modal-nav-btn" onClick={() => onNavigate(-1)}>
            <ArrowLeft size={14} /> Obra anterior
          </button>
          <button type="button" className="modal-nav-btn" onClick={() => onNavigate(1)}>
            Siguiente obra <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

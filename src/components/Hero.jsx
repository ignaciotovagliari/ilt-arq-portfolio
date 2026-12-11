import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export function Hero({ featuredProject, onSelectProject, totalProjects, totalEssays }) {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">Archivo de Arquitectura · Buenos Aires</span>

          <h1 className="pipe-title hero-title">
            <span className="pipe-prefix">|</span>
            Ignacio
            <br />
            <em>Tovagliari</em>
          </h1>

          <p className="hero-subtitle">
            Maestro Mayor de Obras y estudiante de Arquitectura en <strong>FADU UBA</strong>.
            Este archivo reúne proyectos, remodelaciones, renders, exploraciones morfológicas
            y lecturas sobre obras y arquitectos fundamentales.
          </p>

          <div className="hero-actions">
            <a href="#archivo" className="btn btn--primary">
              Explorar archivo
              <ArrowDownRight size={15} />
            </a>
            <a href="#cuaderno" className="btn btn--ghost">
              Obras y arquitectos
            </a>
          </div>

          <div className="hero-meta-strip">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Formación</span>
              <span className="hero-meta-value">MMO · FADU UBA</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Catálogo</span>
              <span className="hero-meta-value">
                {totalProjects} obras · {totalEssays} ensayos
              </span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Distinción</span>
              <span className="hero-meta-value">1° Premio INET 2024</span>
            </div>
          </div>
        </div>

        {featuredProject && (
          <article
            className="hero-plate"
            onClick={() => onSelectProject(featuredProject)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(featuredProject);
              }
            }}
          >
            <div className="hero-plate-media">
              <img src={featuredProject.image} alt={featuredProject.title} />
            </div>
            <div className="hero-plate-caption">
              <div>
                <div className="eyebrow" style={{ marginBottom: '0.2rem' }}>
                  Obra destacada · {featuredProject.code}
                </div>
                <div className="hero-plate-title">
                  <span className="pipe-prefix">|</span>
                  {featuredProject.title}
                </div>
              </div>
              <span className="hero-plate-meta">
                {featuredProject.year} <ArrowUpRight size={12} style={{ display: 'inline' }} />
              </span>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { ARCHIVE_CATEGORIES } from '../data/projects';

export function ArchiveSection({ projects, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [viewMode, setViewMode] = useState('grid');

  const counts = useMemo(() => {
    const map = { todos: projects.length };
    for (const p of projects) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === 'todos') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="archivo" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">01 · Catálogo de Obra</span>
            <h2 className="pipe-title section-title" style={{ marginTop: '0.5rem' }}>
              <span className="pipe-prefix">|</span>
              Archivo
            </h2>
          </div>
          <p className="section-intro">
            Selección curada de proyectos académicos y profesionales, remodelaciones interiores,
            visualizaciones 3D y estudios morfológicos desarrollados en Buenos Aires.
          </p>
        </div>

        <div className="archive-controls">
          <div className="filter-tabs" role="tablist" aria-label="Filtrar archivo por categoría">
            {ARCHIVE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
                <span className="filter-count">{counts[cat.id] || 0}</span>
              </button>
            ))}
          </div>

          <div className="view-toggle" role="group" aria-label="Modo de visualización">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              aria-label="Vista en grilla"
            >
              <LayoutGrid size={14} />
              Grilla
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'index' ? 'active' : ''}`}
              onClick={() => setViewMode('index')}
              aria-label="Vista índice técnico"
            >
              <List size={14} />
              Índice
            </button>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="archive-grid">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="project-card"
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                <div className="project-card-frame">
                  <div className="project-card-media">
                    <img src={project.image} alt={project.title} loading="lazy" />
                    <span className="project-card-code">{project.code}</span>
                  </div>
                </div>

                <div className="project-card-body">
                  <div className="project-card-meta">
                    <span>{project.categoryLabel}</span>
                    <span>
                      {project.location} · {project.year}
                    </span>
                  </div>
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-subtitle">{project.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="index-list" role="table" aria-label="Índice técnico del archivo">
            <div className="index-row index-row--head" role="row">
              <span role="columnheader">Código</span>
              <span role="columnheader">Obra / Estudio</span>
              <span role="columnheader">Categoría</span>
              <span role="columnheader" className="index-loc">
                Ubicación
              </span>
              <span role="columnheader">Año</span>
              <span role="columnheader" aria-label="Abrir" />
            </div>
            {filtered.map((project) => (
              <div
                key={project.id}
                className="index-row"
                role="row"
                tabIndex={0}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                <span className="index-code">{project.code}</span>
                <span className="index-title">{project.title}</span>
                <span className="index-cat">{project.categoryLabel}</span>
                <span className="index-loc">{project.location}</span>
                <span className="index-year">{project.year}</span>
                <span className="index-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

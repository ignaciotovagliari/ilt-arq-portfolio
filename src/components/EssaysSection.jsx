import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ESSAY_FILTERS } from '../data/essays';

export function EssaysSection({ essays, onSelectEssay }) {
  const [filter, setFilter] = useState('todos');

  const filtered = useMemo(() => {
    if (filter === 'todos') return essays;
    return essays.filter((item) => item.type === filter);
  }, [essays, filter]);

  return (
    <section id="cuaderno" className="section dot-grid">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">02 · Cuaderno Editorial</span>
            <h2 className="pipe-title section-title" style={{ marginTop: '0.5rem' }}>
              <span className="pipe-prefix">|</span>
              Obras y Arquitectos
            </h2>
          </div>
          <p className="section-intro">
            Explicaciones breves, lecturas estructurales y pensamientos clave de las series{' '}
            <em>Arquitectura Histórica</em> y <em>Arquitectos</em> publicadas en @ilt_arq.
          </p>
        </div>

        <div className="archive-controls" style={{ borderBottomColor: 'var(--line-dark)' }}>
          <div className="filter-tabs" role="tablist" aria-label="Filtrar ensayos editoriales">
            {ESSAY_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className={`filter-tab ${filter === item.id ? 'active' : ''}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="eyebrow">{filtered.length} lecturas</span>
        </div>

        <div className="essays-grid">
          {filtered.map((essay) => (
            <article
              key={essay.id}
              className="essay-card"
              onClick={() => onSelectEssay(essay)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectEssay(essay);
                }
              }}
            >
              <div>
                <div className="essay-card-top">
                  <span
                    className={`essay-series-tag ${
                      essay.type === 'arquitectos' ? 'essay-series-tag--architect' : ''
                    }`}
                  >
                    {essay.series} · {essay.number}
                  </span>
                  <span>{essay.year}</span>
                </div>

                <h3 className="essay-lead" style={{ marginTop: '1.35rem' }}>
                  {essay.lead}
                </h3>

                <blockquote className="essay-quote" style={{ marginTop: '1.15rem' }}>
                  {essay.quote}
                </blockquote>

                <p className="essay-excerpt" style={{ marginTop: '1rem' }}>
                  {essay.excerpt}
                </p>
              </div>

              <div className="essay-card-footer">
                <span>{essay.location}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  Leer ficha <ArrowUpRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

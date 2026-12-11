import React from 'react';

export function AboutSection() {
  const milestones = [
    {
      year: '2026',
      title: 'Mención Honorífica — Proyecto "NEXO"',
      desc: 'Concurso etapa facultad, Arquitectura 1 · FADU UBA (en colaboración con @jcu_arq).',
    },
    {
      year: '2025—',
      title: 'Arquitectura · FADU UBA',
      desc: 'Formación proyectual, morfología (SRG Cátedra Misuraca) y documentación técnica en Buenos Aires.',
    },
    {
      year: '2024',
      title: '1° Premio — Olimpiadas de la Construcción INET',
      desc: 'Proyecto ganador "Centro Cultural Libertador" (en colaboración con @vasu.arquitectura).',
    },
    {
      year: 'MMO',
      title: 'Maestro Mayor de Obras',
      desc: 'Base técnica en proyecto, dirección constructiva, cómputo y representación arquitectónica.',
    },
  ];

  const services = [
    {
      title: 'Proyectos y Anteproyectos',
      desc: 'Desarrollo integral de vivienda unifamiliar, colectiva y equipamiento con rigor espacial y técnico.',
    },
    {
      title: 'Remodelaciones e Interiorismo',
      desc: 'Reconfiguración funcional, materialidad noble e iluminación natural para departamentos y locales.',
    },
    {
      title: 'Visualización y Renders',
      desc: 'Imágenes exteriores e interiores de estética editorial, axonometrías y láminas de presentación.',
    },
    {
      title: 'Documentación y Exploración',
      desc: 'Planos técnicos, detalles constructivos, modelado 3D y estudios geométricos de forma.',
    },
  ];

  return (
    <section id="sobre-mi" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">03 · Perfil y Enfoque</span>
            <h2 className="pipe-title section-title" style={{ marginTop: '0.5rem' }}>
              <span className="pipe-prefix">|</span>
              Sobre mí
            </h2>
          </div>
        </div>

        <div className="about-grid">
          <div>
            <p className="about-lead">
              Entiendo la arquitectura como un archivo vivo donde la técnica constructiva, la luz y
              el estudio de la historia dialogan en cada proyecto.
            </p>
            <div className="about-body">
              <p>
                Soy <strong>Ignacio Luca Tovagliari</strong>, Maestro Mayor de Obras y estudiante de
                Arquitectura en la Facultad de Arquitectura, Diseño y Urbanismo de la Universidad de
                Buenos Aires (<strong>FADU UBA</strong>).
              </p>
              <p>
                A través de <strong>ILT_ARQ</strong> documento tanto el desarrollo de proyectos
                propios, remodelaciones y renders arquitectónicos como el análisis de obras
                históricas y referentes que moldearon nuestra manera de pensar el espacio.
              </p>
              <p>
                Cada lámina, maqueta o visualización busca claridad geométrica, honestidad material
                —ladrillo, hormigón visto, madera— y una lectura serena de la escala humana.
              </p>
            </div>
          </div>

          <div className="about-blocks">
            <div>
              <h3 className="about-block-title">Trayectoria y Reconocimientos</h3>
              <ul className="milestone-list">
                {milestones.map((m) => (
                  <li key={m.title} className="milestone-item">
                    <span className="milestone-year">{m.year}</span>
                    <div>
                      <div className="milestone-title">{m.title}</div>
                      <div className="milestone-desc">{m.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="about-block-title">Áreas de Trabajo</h3>
              <div className="services-grid">
                {services.map((s) => (
                  <div key={s.title} className="service-box">
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

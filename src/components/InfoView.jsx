import React, { useEffect, useState } from 'react';
import { IltLogo } from './IltLogo';
import { asset } from '../utils/asset';

const CONTACT_EMAIL = 'ignaciotovagliari@gmail.com';

const EXPERIENCE = [
  {
    period: 'ACTUALIDAD',
    role: 'Dibujante Técnico — Mantelectric',
    detail: 'Desarrollo de planimetría técnica, documentación ejecutiva y relevamientos.',
  },
  {
    period: '2026 — PRESENTE',
    role: 'Cofundador — krea3d.estudio',
    detail: 'Impresión 3D, prototipado y fabricación de maquetas arquitectónicas.',
  },
  {
    period: 'MAR 2024 — ABR 2025',
    role: 'Estudio BDarquitectura',
    detail:
      'Diseño y documentación de proyectos, obras nuevas y refacciones, supervisión de obra, control de materiales, maquetas 3D y presentaciones gráficas.',
  },
  {
    period: 'AGO — DIC 2024',
    role: 'Olimpiadas de Construcción INET 2024',
    detail: null,
    highlight: true,
  },
];

const EDUCATION = [
  {
    period: '2023 — PRESENTE',
    title: 'Arquitectura',
    institution: 'Universidad de Buenos Aires (FADU - UBA).',
    note: null,
  },
  {
    period: '2019 — 2024',
    title: 'Maestro Mayor de Obras',
    institution: 'Escuela Cristiana Evangélica Argentina (ECEA)',
    note: 'Reconocido como Abanderado',
  },
];

const TOOLS = [
  {
    category: 'CAD & MODELADO 3D',
    items: 'AutoCAD, SketchUp.',
  },
  {
    category: 'VISUALIZACIÓN & GRÁFICA',
    items: 'D5 Render, Adobe Photoshop, dibujo a mano alzada.',
  },
  {
    category: 'FABRICACIÓN DIGITAL',
    items: 'Impresión 3D (FDM), prototipado y maquetas físicas de estudio.',
  },
  {
    category: 'DOCUMENTACIÓN & GESTIÓN',
    items: 'Planimetría ejecutiva, cómputo técnico y Paquete Office.',
  },
];

export function InfoView({ posts, onBack, onSelectPost }) {
  const [copied, setCopied] = useState(false);
  const [portraitVisible, setPortraitVisible] = useState(
    typeof __HAS_PORTRAIT__ !== 'undefined' ? Boolean(__HAS_PORTRAIT__) : false
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="info-view"
      aria-label="Info y Perfil de Ignacio Luca Tovagliari"
      className="arch-cut-enter w-full bg-[var(--bg)] text-[var(--fg)]"
    >
      {/* Encabezado de la vista INFO delimitado por líneas de 1px */}
      <div className="w-full border-b border-[var(--fg)] px-4 md:px-8 py-3 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--fg)] px-1.5 py-0.5 bg-transparent border-0 cursor-pointer hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150"
        >
          ← VOLVER
        </button>

        <span className="font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--fg)]">
          INFO &nbsp;·&nbsp; PERFIL
        </span>
      </div>

      {/* Grilla arquitectónica en dos columnas (40% / 60% en desktop, apilada en mobile) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-[2fr_3fr] divide-y lg:divide-y-0 lg:divide-x divide-[var(--fg)] border-b border-[var(--fg)]">
        {/* COLUMNA IZQUIERDA (40%): Identidad, Bio, Retrato opcional y Contacto */}
        <div className="flex flex-col divide-y divide-[var(--fg)]">
          {/* Bloque Identidad + Bio */}
          <div className="px-4 md:px-8 py-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-start gap-4 sm:gap-5">
              <div className="w-[136px] sm:w-[156px] shrink-0">
                <IltLogo size={null} color="var(--fg)" showName className="w-full h-auto block" />
              </div>

              {/* Retrato cuadrado a color al lado del logo (marco 1px sensible a polaridad) */}
              {portraitVisible && (
                <div className="aspect-square w-[136px] sm:w-[156px] shrink-0 rounded-none border border-current overflow-hidden bg-[var(--surface)]">
                  <img
                    src="./portrait.jpg"
                    alt="Ignacio Luca Tovagliari"
                    loading="eager"
                    onError={() => setPortraitVisible(false)}
                    className="w-full h-full object-cover object-top block"
                  />
                </div>
              )}
            </div>

            <p className="m-0 font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--muted)] leading-relaxed">
              MAESTRO MAYOR DE OBRAS &nbsp;·&nbsp; ESTUDIANTE DE ARQUITECTURA (FADU - UBA)
            </p>

            <p className="m-0 font-normal text-[13px] leading-[1.75] text-[var(--fg)]">
              Maestro Mayor de Obras y estudiante de Arquitectura en la Universidad de Buenos Aires
              (FADU-UBA). Combino la práctica en documentación técnica, dirección de obra y
              fabricación digital con el desarrollo de proyectos académicos y concursos, buscando
              soluciones constructivas racionales, precisas y sensibles a la escala humana.
            </p>
          </div>

          {/* Bloque de Contacto delimitado por líneas de 1px */}
          <div className="flex flex-col divide-y divide-[var(--rule)]">
            <div className="px-4 md:px-8 py-3.5 flex flex-col gap-1">
              <span className="font-medium text-[10px] tracking-[0.2em] uppercase text-[var(--muted)]">
                UBICACIÓN
              </span>
              <span className="font-medium text-[11px] tracking-[0.14em] uppercase text-[var(--fg)]">
                BUENOS AIRES, ARGENTINA
              </span>
            </div>

            <div className="px-4 md:px-8 py-3.5 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-medium text-[10px] tracking-[0.2em] uppercase text-[var(--muted)]">
                  EMAIL
                </span>
                <span className="font-medium text-[11px] tracking-[0.1em] text-[var(--fg)] break-all">
                  {CONTACT_EMAIL}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`font-medium text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 border border-[var(--fg)] cursor-pointer transition-colors duration-150 shrink-0 ${
                  copied
                    ? 'bg-[var(--fg)] text-[var(--bg)]'
                    : 'bg-transparent text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
                }`}
              >
                {copied ? 'COPIADO ✓' : 'COPIAR'}
              </button>
            </div>

            <div className="px-4 md:px-8 py-3.5 flex flex-col gap-1">
              <span className="font-medium text-[10px] tracking-[0.2em] uppercase text-[var(--muted)]">
                IDIOMAS
              </span>
              <span className="font-medium text-[11px] tracking-[0.14em] uppercase text-[var(--fg)]">
                ESPAÑOL (NATIVO) &nbsp;·&nbsp; INGLÉS (MEDIO / ALTO)
              </span>
            </div>

            <div className="px-4 md:px-8 py-5 flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.instagram.com/ilt_arq/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-medium text-[10px] tracking-[0.18em] uppercase px-3.5 py-2 border border-[var(--fg)] text-[var(--fg)] bg-transparent hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150"
              >
                @ILT_ARQ ↗
              </a>
              <a
                href="https://krea3destudio.github.io/CATALOGO-KREA/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-medium text-[10px] tracking-[0.18em] uppercase px-3.5 py-2 border border-[var(--fg)] text-[var(--fg)] bg-transparent hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150"
              >
                KREA3D.ESTUDIO ↗
              </a>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA (60%): Trayectoria, Formación, Herramientas e Índice */}
        <div className="flex flex-col divide-y divide-[var(--fg)]">
          {/* 01 / EXPERIENCIA & PRÁCTICA PROFESIONAL */}
          <div>
            <div className="w-full bg-[var(--fg)] text-[var(--bg)] px-4 md:px-8 py-2">
              <h2 className="m-0 font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--bg)]">
                01 / EXPERIENCIA &amp; PRÁCTICA PROFESIONAL
              </h2>
            </div>

            <div className="divide-y divide-[var(--rule)]">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.role}
                  className="px-4 md:px-8 py-4 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1.5 sm:gap-4 items-baseline"
                >
                  <span className="font-medium text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] tabular-nums">
                    {item.period}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="m-0 font-semibold text-[13px] text-[var(--fg)] leading-snug">
                      {item.role}
                    </h3>
                    {item.highlight ? (
                      <p className="m-0 font-normal text-[12px] leading-[1.65] text-[var(--fg)]/85">
                        <strong className="font-semibold text-[var(--fg)]">
                          1.º Puesto Etapa Nacional
                        </strong>{' '}
                        y{' '}
                        <strong className="font-semibold text-[var(--fg)]">
                          2.º Puesto Etapa Jurisdiccional
                        </strong>
                        . Diseño, documentación ejecutiva, cálculo estructural y postproducción
                        gráfica.
                      </p>
                    ) : (
                      <p className="m-0 font-normal text-[12px] leading-[1.65] text-[var(--fg)]/85">
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 02 / FORMACIÓN ACADÉMICA */}
          <div>
            <div className="w-full bg-[var(--fg)] text-[var(--bg)] px-4 md:px-8 py-2">
              <h2 className="m-0 font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--bg)]">
                02 / FORMACIÓN ACADÉMICA
              </h2>
            </div>

            <div className="divide-y divide-[var(--rule)]">
              {EDUCATION.map((item) => (
                <div
                  key={item.title}
                  className="px-4 md:px-8 py-4 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1.5 sm:gap-4 items-baseline"
                >
                  <span className="font-medium text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] tabular-nums">
                    {item.period}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="m-0 font-semibold text-[13px] text-[var(--fg)] leading-snug">
                      {item.title}
                    </h3>
                    <p className="m-0 font-normal text-[12px] leading-[1.65] text-[var(--fg)]/85">
                      {item.institution}
                      {item.note && (
                        <>
                          {' '}
                          · <em className="italic text-[var(--fg)]">{item.note}</em>.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 03 / HERRAMIENTAS & METODOLOGÍA (Grilla interna 2x2 de 1px) */}
          <div>
            <div className="w-full bg-[var(--fg)] text-[var(--bg)] px-4 md:px-8 py-2">
              <h2 className="m-0 font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--bg)]">
                03 / HERRAMIENTAS &amp; METODOLOGÍA
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              {TOOLS.map((tool, idx) => (
                <div
                  key={tool.category}
                  className={`px-4 md:px-8 py-4 flex flex-col gap-1.5 border-[var(--rule)] ${
                    idx < 2 ? 'border-b' : ''
                  } ${idx === 2 ? 'border-b sm:border-b-0' : ''} ${
                    idx % 2 === 0 ? 'sm:border-r' : ''
                  }`}
                >
                  <span className="font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--muted)]">
                    {tool.category}
                  </span>
                  <p className="m-0 font-normal text-[12px] leading-[1.65] text-[var(--fg)]">
                    {tool.items}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 04 / ÍNDICE DE PROYECTOS & CONCURSOS */}
          <div>
            <div className="w-full bg-[var(--fg)] text-[var(--bg)] px-4 md:px-8 py-2">
              <h2 className="m-0 font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--bg)]">
                04 / ÍNDICE DE PROYECTOS &amp; CONCURSOS
              </h2>
            </div>

            <div className="divide-y divide-[var(--rule)]">
              {posts.map((post) => {
                const sectionLabel = Array.isArray(post.sections)
                  ? post.sections[0]
                  : post.section;
                return (
                  <button
                    key={post.slug}
                    type="button"
                    onClick={() => onSelectPost(post)}
                    className="w-full text-left px-4 md:px-8 py-3 bg-transparent border-0 cursor-pointer flex items-baseline justify-between gap-4 hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150 group"
                  >
                    <span className="font-medium text-[11px] tracking-[0.12em] uppercase leading-snug">
                      {post.title}
                      {post.isCollaboration && post.collaborators?.length > 0 && (
                        <span className="text-[var(--muted)] font-normal group-hover:text-[var(--bg)]/70">
                          {' '}
                          / {post.collaborators.join(', ')}
                        </span>
                      )}
                    </span>

                    <span className="font-medium text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] group-hover:text-[var(--bg)] shrink-0">
                      {sectionLabel} ↗
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

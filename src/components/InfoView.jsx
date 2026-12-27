import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { IltLogo } from './IltLogo';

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
    items: ['AutoCAD', 'SketchUp'],
  },
  {
    category: 'VISUALIZACIÓN & GRÁFICA',
    items: ['D5 Render', 'Adobe Photoshop', 'Dibujo a mano alzada'],
  },
  {
    category: 'FABRICACIÓN DIGITAL',
    items: ['Impresión 3D (FDM)', 'Prototipado', 'Maquetas físicas'],
  },
  {
    category: 'DOCUMENTACIÓN & GESTIÓN',
    items: ['Planimetría ejecutiva', 'Cómputo técnico', 'Paquete Office'],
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
      className="view-enter w-full pt-[84px] sm:pt-[96px] pb-16 sm:pb-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Cabecera superior */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--fg)] text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver
          </button>

          <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[var(--muted)]">
            [ INFO · PERFIL ]
          </span>
        </div>

        {/* Grilla Bento 2 columnas (40% / 60% en desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-5 sm:gap-6 items-start">
          {/* COLUMNA IZQUIERDA: Identidad, Retrato, Bio y Contacto */}
          <div className="flex flex-col gap-5 sm:gap-6">
            <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <div className="w-[126px] sm:w-[144px] shrink-0">
                  <IltLogo size={null} color="var(--fg)" showName className="w-full h-auto block" />
                </div>

                {/* Retrato cuadrado a color al lado del logo */}
                {portraitVisible && (
                  <div className="aspect-square w-[126px] sm:w-[144px] shrink-0 rounded-2xl border border-[var(--border-strong)] overflow-hidden bg-[var(--surface-subtle)]">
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

              <span className="inline-block text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--muted)] leading-relaxed">
                MAESTRO MAYOR DE OBRAS &nbsp;·&nbsp; ESTUDIANTE DE ARQUITECTURA (FADU - UBA)
              </span>

              <p className="m-0 font-normal text-[13.5px] leading-[1.75] text-[var(--fg)]">
                Maestro Mayor de Obras y estudiante de Arquitectura en la Universidad de Buenos
                Aires (FADU-UBA). Combino la práctica en documentación técnica, dirección de obra y
                fabricación digital con el desarrollo de proyectos académicos y concursos, buscando
                soluciones constructivas racionales, precisas y sensibles a la escala humana.
              </p>
            </div>

            {/* Tarjeta de Contacto */}
            <div className="rounded-[28px] obsidian-ambient text-white border border-white/10 p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] uppercase text-white/55">
                <MapPin className="w-3.5 h-3.5 text-[#E6562B]" />
                <span>BUENOS AIRES, ARGENTINA</span>
              </div>

              <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
                <div className="min-w-0">
                  <span className="block text-[10px] font-medium tracking-[0.18em] uppercase text-white/50 mb-1">
                    EMAIL DIRECTO
                  </span>
                  <span className="block font-semibold text-[13px] text-white break-all">
                    {CONTACT_EMAIL}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer border ${
                    copied
                      ? 'bg-[#E6562B] text-white border-[#E6562B]'
                      : 'bg-white/[0.1] hover:bg-white/[0.2] text-white border-white/15'
                  }`}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>

              <div className="pt-4 border-t border-white/10">
                <span className="block text-[10px] font-medium tracking-[0.18em] uppercase text-white/50 mb-1">
                  IDIOMAS
                </span>
                <span className="block font-medium text-[12px] tracking-[0.08em] uppercase text-white/90">
                  ESPAÑOL (NATIVO) &nbsp;·&nbsp; INGLÉS (MEDIO / ALTO)
                </span>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href="https://www.instagram.com/ilt_arq/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#0A0A0D] text-[11px] font-semibold tracking-[0.1em] uppercase hover:bg-white/90 transition-colors"
                >
                  @ILT_ARQ <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://krea3destudio.github.io/CATALOGO-KREA/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E6562B] text-white text-[11px] font-semibold tracking-[0.1em] uppercase hover:bg-[#f06338] transition-colors"
                >
                  KREA3D.ESTUDIO <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: Experiencia, Formación, Herramientas e Índice */}
          <div className="flex flex-col gap-5 sm:gap-6">
            {/* 01 / EXPERIENCIA */}
            <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
              <h2 className="m-0 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-6">
                [01] EXPERIENCIA &amp; PRÁCTICA PROFESIONAL
              </h2>

              <div className="divide-y divide-[var(--border)]">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.role}
                    className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1.5 sm:gap-5 items-baseline"
                  >
                    <span className="font-medium text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] tabular-nums">
                      {item.period}
                    </span>
                    <div>
                      <h3 className="m-0 font-semibold text-[14px] text-[var(--fg)] leading-snug">
                        {item.role}
                      </h3>
                      {item.highlight ? (
                        <p className="mt-1.5 mb-0 text-[12.5px] leading-[1.65] text-[var(--muted)]">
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
                        <p className="mt-1.5 mb-0 text-[12.5px] leading-[1.65] text-[var(--muted)]">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 02 / FORMACIÓN */}
            <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
              <h2 className="m-0 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-6">
                [02] FORMACIÓN ACADÉMICA
              </h2>

              <div className="divide-y divide-[var(--border)]">
                {EDUCATION.map((item) => (
                  <div
                    key={item.title}
                    className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1.5 sm:gap-5 items-baseline"
                  >
                    <span className="font-medium text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] tabular-nums">
                      {item.period}
                    </span>
                    <div>
                      <h3 className="m-0 font-semibold text-[14px] text-[var(--fg)] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 mb-0 text-[12.5px] leading-[1.65] text-[var(--muted)]">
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

            {/* 03 / HERRAMIENTAS */}
            <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
              <h2 className="m-0 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-6">
                [03] HERRAMIENTAS &amp; METODOLOGÍA
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {TOOLS.map((tool) => (
                  <div
                    key={tool.category}
                    className="p-4 rounded-2xl bg-[var(--surface-subtle)]/70 border border-[var(--border)]"
                  >
                    <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--muted)] mb-2.5">
                      {tool.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {tool.items.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[11px] font-medium text-[var(--fg)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 04 / ÍNDICE DE OBRAS */}
            <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
              <h2 className="m-0 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--muted)] mb-5">
                [04] ÍNDICE DE PROYECTOS &amp; CONCURSOS
              </h2>

              <div className="divide-y divide-[var(--border)]">
                {posts.map((post) => {
                  const sectionLabel = Array.isArray(post.sections)
                    ? post.sections[0]
                    : post.section;
                  return (
                    <button
                      key={post.slug}
                      type="button"
                      onClick={() => onSelectPost(post)}
                      className="w-full text-left py-3 px-2 -mx-2 rounded-xl bg-transparent border-0 cursor-pointer flex items-center justify-between gap-4 hover:bg-[var(--surface-subtle)] transition-colors duration-150 group"
                    >
                      <span className="font-medium text-[12px] text-[var(--fg)] leading-snug">
                        {post.title}
                        {post.isCollaboration && post.collaborators?.length > 0 && (
                          <span className="text-[var(--muted)] font-normal">
                            {' '}
                            / {post.collaborators.join(', ')}
                          </span>
                        )}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[var(--muted)] group-hover:text-[var(--fg)] shrink-0">
                        {sectionLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

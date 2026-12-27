import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Printer } from 'lucide-react';
import { IltLogo } from './IltLogo';

const CONTACT_EMAIL = 'ignaciotovagliari@gmail.com';

const EXPERIENCE = [
  {
    period: 'ACTUALIDAD',
    role: 'Dibujante Técnico',
    company: 'Mantelectric',
    points: [
      'Desarrollo de planimetría técnica y documentación ejecutiva.',
      'Relevamientos en sitio y actualización de planos conforme a obra.',
    ],
  },
  {
    period: '2026 — PRESENTE',
    role: 'Cofundador & Producción 3D',
    company: 'krea3d.estudio',
    points: [
      'Fabricación digital, prototipado e impresión 3D (FDM) a medida.',
      'Producción de maquetas arquitectónicas y piezas a partir de planos y modelos 3D.',
    ],
  },
  {
    period: 'MAR 2024 — ABR 2025',
    role: 'Asistente de Proyecto y Obra',
    company: 'Estudio BDarquitectura',
    points: [
      'Diseño y documentación ejecutiva para obras nuevas y refacciones.',
      'Supervisión de obra, control de materiales, maquetas 3D y presentaciones gráficas.',
    ],
  },
];

const AWARDS = [
  {
    year: '2024',
    title: '1.º Puesto Nacional · 2.º Puesto Jurisdiccional',
    org: 'Olimpiadas de Construcción — INET',
    detail: 'Diseño arquitectónico, documentación ejecutiva, cálculo estructural y representación gráfica.',
  },
  {
    year: '2024',
    title: 'Mención Honorífica — Proyecto "NEXO"',
    org: 'Concurso etapa facultativa · FADU — UBA',
    detail: 'Propuesta integral de vinculación urbana y desarrollo proyectual en Taller A1.',
  },
  {
    year: '2024',
    title: 'Abanderado',
    org: 'Escuela Cristiana Evangélica Argentina (ECEA)',
    detail: 'Distinción al mérito académico en la carrera de Maestro Mayor de Obras.',
  },
];

const EDUCATION = [
  {
    period: '2023 — PRESENTE',
    degree: 'Arquitectura',
    institution: 'Universidad de Buenos Aires (FADU — UBA)',
    note: 'En curso',
  },
  {
    period: '2019 — 2024',
    degree: 'Maestro Mayor de Obras',
    institution: 'Escuela Cristiana Evangélica Argentina (ECEA)',
    note: 'Graduado · Abanderado',
  },
];

const SKILLS = [
  { label: 'CAD & Modelado 3D', value: 'AutoCAD · SketchUp' },
  { label: 'Visualización & Gráfica', value: 'D5 Render · Adobe Photoshop · Dibujo a mano alzada' },
  { label: 'Fabricación Digital', value: 'Impresión 3D (FDM) · Prototipado · Maquetas físicas' },
  { label: 'Obra & Documentación', value: 'Planimetría ejecutiva · Relevamientos · Cómputo técnico · Office' },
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
      aria-label="Currículum de Ignacio Luca Tovagliari"
      className="view-enter w-full pt-[80px] sm:pt-[92px] pb-16 sm:pb-24 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto">
        {/* Barra de acciones superior */}
        <div className="no-print flex items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--fg)] text-[11px] font-medium tracking-[0.1em] uppercase transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--fg)] text-white text-[11px] font-medium tracking-[0.1em] uppercase hover:opacity-85 transition-opacity cursor-pointer border-0"
          >
            <Printer className="w-3.5 h-3.5" />
            Imprimir / PDF
          </button>
        </div>

        {/* Documento de Currículum Vitae */}
        <div className="rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] border border-[var(--border)] overflow-hidden">
          {/* 1. CABECERA EJECUTIVA DEL CV */}
          <div className="p-6 sm:p-10 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              {portraitVisible && (
                <div className="aspect-square w-20 sm:w-24 shrink-0 rounded-2xl border border-[var(--border-strong)] overflow-hidden bg-[var(--surface-subtle)]">
                  <img
                    src="./portrait.jpg"
                    alt="Ignacio Luca Tovagliari"
                    loading="eager"
                    onError={() => setPortraitVisible(false)}
                    className="w-full h-full object-cover object-top block"
                  />
                </div>
              )}

              <div>
                <h1 className="m-0 text-[clamp(1.4rem,3vw,2.1rem)] font-bold tracking-[-0.025em] leading-tight text-[var(--fg)]">
                  Ignacio Luca Tovagliari
                </h1>
                <p className="mt-1 mb-0 text-[12px] sm:text-[13px] font-medium text-[var(--accent)]">
                  Maestro Mayor de Obras · Estudiante de Arquitectura (FADU — UBA)
                </p>
                <p className="mt-1.5 mb-0 text-[11px] font-normal text-[var(--accent)]">
                  Buenos Aires, Argentina · Español (Nativo) · Inglés (Intermedio — Alto)
                </p>
              </div>
            </div>

            <div className="hidden sm:block w-12 shrink-0 opacity-90">
              <IltLogo size={48} color="#0E0E10" />
            </div>
          </div>

          {/* Barra de contacto directo */}
          <div className="px-6 sm:px-10 py-4 bg-[var(--bg)]/60 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-[12px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-[var(--fg)] hover:opacity-70 transition-opacity"
              >
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="no-print inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[10px] font-medium tracking-[0.1em] uppercase text-[var(--fg)] cursor-pointer transition-colors"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium tracking-[0.08em] uppercase">
              <a
                href="https://www.instagram.com/ilt_arq/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--fg)] hover:opacity-65 transition-opacity"
              >
                @ILT_ARQ <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="https://krea-3d-estudio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--fg)] hover:opacity-65 transition-opacity"
              >
                krea3d.estudio <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Cuerpo del CV */}
          <div className="p-6 sm:p-10 space-y-10">
            {/* 2. PERFIL PROFESIONAL */}
            <section aria-label="Perfil profesional">
              <h2 className="m-0 text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--accent)] mb-3">
                Perfil profesional
              </h2>
              <p className="m-0 text-[13.5px] leading-[1.8] text-[var(--fg)] max-w-3xl">
                Maestro Mayor de Obras y estudiante de Arquitectura (FADU — UBA) con experiencia en
                documentación técnica ejecutiva, seguimiento de obra, modelado y visualización 3D, y
                fabricación digital de maquetas. Orientado a aportar precisión constructiva,
                resolución técnica y criterio proyectual en estudios de arquitectura y equipos de
                obra.
              </p>
            </section>

            {/* 3. EXPERIENCIA PROFESIONAL */}
            <section aria-label="Experiencia profesional" className="pt-8 border-t border-[var(--border)]">
              <h2 className="m-0 text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--accent)] mb-6">
                Experiencia profesional
              </h2>

              <div className="space-y-6">
                {EXPERIENCE.map((item) => (
                  <div
                    key={`${item.company}-${item.period}`}
                    className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-6 items-baseline"
                  >
                    <span className="text-[10.5px] font-medium tracking-[0.12em] uppercase text-[var(--accent)] tabular-nums">
                      {item.period}
                    </span>

                    <div>
                      <h3 className="m-0 text-[14px] font-semibold text-[var(--fg)]">
                        {item.role}{' '}
                        <span className="font-normal text-[var(--accent)]">— {item.company}</span>
                      </h3>
                      <ul className="mt-2 mb-0 pl-4 space-y-1 text-[13px] leading-[1.65] text-[var(--fg)]/85 list-disc">
                        {item.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. PREMIOS & DISTINCIONES */}
            <section aria-label="Premios y distinciones" className="pt-8 border-t border-[var(--border)]">
              <h2 className="m-0 text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--accent)] mb-6">
                Premios &amp; distinciones
              </h2>

              <div className="space-y-5">
                {AWARDS.map((award) => (
                  <div
                    key={award.title}
                    className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6 items-baseline"
                  >
                    <span className="text-[10.5px] font-medium tracking-[0.12em] uppercase text-[var(--accent)] tabular-nums">
                      {award.year}
                    </span>
                    <div>
                      <h3 className="m-0 text-[13.5px] font-semibold text-[var(--fg)]">
                        {award.title}
                      </h3>
                      <p className="mt-0.5 mb-0 text-[12px] font-medium text-[var(--accent)]">
                        {award.org}
                      </p>
                      <p className="mt-1 mb-0 text-[12.5px] leading-[1.6] text-[var(--fg)]/80">
                        {award.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. FORMACIÓN ACADÉMICA */}
            <section aria-label="Formación académica" className="pt-8 border-t border-[var(--border)]">
              <h2 className="m-0 text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--accent)] mb-6">
                Formación académica
              </h2>

              <div className="space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6 items-baseline"
                  >
                    <span className="text-[10.5px] font-medium tracking-[0.12em] uppercase text-[var(--accent)] tabular-nums">
                      {edu.period}
                    </span>
                    <div>
                      <h3 className="m-0 text-[13.5px] font-semibold text-[var(--fg)]">
                        {edu.degree}{' '}
                        <span className="font-normal text-[var(--accent)]">· {edu.note}</span>
                      </h3>
                      <p className="mt-0.5 mb-0 text-[12.5px] text-[var(--accent)]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. COMPETENCIAS TÉCNICAS */}
            <section aria-label="Competencias técnicas" className="pt-8 border-t border-[var(--border)]">
              <h2 className="m-0 text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--accent)] mb-5">
                Competencias técnicas &amp; software
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILLS.map((skill) => (
                  <div
                    key={skill.label}
                    className="p-4 rounded-2xl bg-[var(--bg)]/70 border border-[var(--border)]"
                  >
                    <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--fg)] mb-1">
                      {skill.label}
                    </span>
                    <p className="m-0 text-[12.5px] leading-relaxed text-[var(--accent)]">
                      {skill.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. OBRAS SELECCIONADAS (acceso directo al portfolio) */}
            <section
              aria-label="Obras seleccionadas"
              className="no-print pt-8 border-t border-[var(--border)]"
            >
              <h2 className="m-0 text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--accent)] mb-4">
                Obras seleccionadas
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
                      className="w-full text-left py-2.5 bg-transparent border-0 cursor-pointer flex items-center justify-between gap-4 hover:opacity-65 transition-opacity"
                    >
                      <span className="font-medium text-[12.5px] text-[var(--fg)]">
                        {post.title}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.12em] uppercase text-[var(--accent)] shrink-0">
                        {sectionLabel === 'EXPLORACIONES MORFOLÓGICAS'
                          ? 'EXPLORACIONES'
                          : sectionLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy } from 'lucide-react';
import { IltLogo } from './IltLogo';

const CONTACT_EMAIL = 'ignaciotovagliari@gmail.com';

const EXPERIENCE = [
  {
    period: 'ACTUALIDAD',
    role: 'Dibujante Técnico — Mantelectric',
    detail: 'Planimetría técnica, documentación ejecutiva y relevamientos.',
  },
  {
    period: '2026 — PRESENTE',
    role: 'Cofundador — krea3d.estudio',
    detail: 'Impresión 3D, prototipado y maquetas arquitectónicas.',
  },
  {
    period: 'MAR 2024 — ABR 2025',
    role: 'Estudio BDarquitectura',
    detail:
      'Diseño y documentación de proyectos, obras nuevas y refacciones, supervisión de obra y maquetas 3D.',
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
    note: 'Abanderado',
  },
];

const TOOLS = [
  { category: 'CAD & 3D', items: 'AutoCAD, SketchUp' },
  { category: 'Visualización', items: 'D5 Render, Photoshop, dibujo a mano alzada' },
  { category: 'Fabricación', items: 'Impresión 3D (FDM), prototipado y maquetas' },
  { category: 'Documentación', items: 'Planimetría ejecutiva, cómputo y Office' },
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
      aria-label="Info y Perfil"
      className="view-enter w-full pt-[80px] sm:pt-[92px] pb-16 sm:pb-24 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-7">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--fg)] text-[11px] font-medium tracking-[0.1em] uppercase transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver
          </button>

          <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--accent)]">
            Info
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-5 items-start">
          {/* Izquierda: Identidad + Retrato + Contacto */}
          <div className="flex flex-col gap-5">
            <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--border)] p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-4">
                <div className="w-[120px] sm:w-[136px] shrink-0">
                  <IltLogo size={null} color="var(--fg)" showName className="w-full h-auto block" />
                </div>

                {portraitVisible && (
                  <div className="aspect-square w-[120px] sm:w-[136px] shrink-0 rounded-2xl border border-[var(--border-strong)] overflow-hidden bg-[var(--surface-subtle)]">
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

              <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[var(--accent)]">
                Maestro Mayor de Obras · Arquitectura (FADU - UBA)
              </span>

              <p className="m-0 font-normal text-[13px] leading-[1.75] text-[var(--fg)]">
                Combino la práctica en documentación técnica, dirección de obra y fabricación
                digital con el desarrollo de proyectos académicos y concursos, buscando soluciones
                constructivas racionales y precisas.
              </p>
            </div>

            <div className="rounded-[24px] obsidian-stage text-white border border-white/10 p-6 flex flex-col gap-4">
              <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-white/55">
                Buenos Aires, Argentina · Español / Inglés
              </span>

              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="font-medium text-[13px] text-white break-all">
                  {CONTACT_EMAIL}
                </span>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[10px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer border-0"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
                <a
                  href="https://www.instagram.com/ilt_arq/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white text-[#0D0D10] text-[11px] font-semibold tracking-[0.08em] uppercase hover:bg-white/90 transition-colors"
                >
                  @ILT_ARQ <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://krea3destudio.github.io/CATALOGO-KREA/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 text-white text-[11px] font-medium tracking-[0.08em] uppercase hover:bg-white/20 transition-colors"
                >
                  krea3d.estudio <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Derecha: Trayectoria sintética */}
          <div className="flex flex-col gap-5">
            <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--border)] p-6">
              <h2 className="m-0 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-5">
                Experiencia
              </h2>

              <div className="divide-y divide-[var(--border)]">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.role}
                    className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4 items-baseline"
                  >
                    <span className="text-[10px] font-medium tracking-[0.12em] uppercase text-[var(--accent)] tabular-nums">
                      {item.period}
                    </span>
                    <div>
                      <h3 className="m-0 font-semibold text-[13.5px] text-[var(--fg)]">
                        {item.role}
                      </h3>
                      {item.highlight ? (
                        <p className="mt-1 mb-0 text-[12.5px] leading-[1.6] text-[var(--accent)]">
                          <strong className="font-semibold text-[var(--fg)]">
                            1.º Puesto Nacional
                          </strong>{' '}
                          y{' '}
                          <strong className="font-semibold text-[var(--fg)]">
                            2.º Puesto Jurisdiccional
                          </strong>
                          . Diseño, documentación ejecutiva y cálculo estructural.
                        </p>
                      ) : (
                        <p className="mt-1 mb-0 text-[12.5px] leading-[1.6] text-[var(--accent)]">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--border)] p-6">
              <h2 className="m-0 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-5">
                Formación
              </h2>

              <div className="divide-y divide-[var(--border)]">
                {EDUCATION.map((item) => (
                  <div
                    key={item.title}
                    className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4 items-baseline"
                  >
                    <span className="text-[10px] font-medium tracking-[0.12em] uppercase text-[var(--accent)] tabular-nums">
                      {item.period}
                    </span>
                    <div>
                      <h3 className="m-0 font-semibold text-[13.5px] text-[var(--fg)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 mb-0 text-[12.5px] text-[var(--accent)]">
                        {item.institution}
                        {item.note ? ` · ${item.note}` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--border)] p-6">
              <h2 className="m-0 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-4">
                Herramientas
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TOOLS.map((tool) => (
                  <div key={tool.category}>
                    <span className="block text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--fg)] mb-1">
                      {tool.category}
                    </span>
                    <p className="m-0 text-[12.5px] text-[var(--accent)] leading-relaxed">
                      {tool.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--border)] p-6">
              <h2 className="m-0 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-4">
                Obras
              </h2>

              <div className="divide-y divide-[var(--border)]">
                {posts.map((post) => (
                  <button
                    key={post.slug}
                    type="button"
                    onClick={() => onSelectPost(post)}
                    className="w-full text-left py-2.5 bg-transparent border-0 cursor-pointer flex items-center justify-between gap-4 hover:opacity-65 transition-opacity"
                  >
                    <span className="font-medium text-[12.5px] text-[var(--fg)]">
                      {post.title}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

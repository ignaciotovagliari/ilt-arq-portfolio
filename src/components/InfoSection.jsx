import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const CONTACT_EMAIL = 'contacto@iltarq.com';

export function InfoSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const education = [
    {
      period: '2025 — ACT.',
      title: 'Arquitectura · FADU UBA',
      detail: 'Facultad de Arquitectura, Diseño y Urbanismo — Universidad de Buenos Aires.',
    },
    {
      period: 'TÍTULO',
      title: 'Maestro Mayor de Obras (MMO)',
      detail: 'Formación técnica en proyecto, documentación ejecutiva, cómputo y obra.',
    },
  ];

  const awards = [
    {
      year: '2026',
      title: 'Mención Honorífica — Proyecto "NEXO"',
      detail: 'Concurso etapa facultad · Arquitectura 1, FADU UBA (con @jcu_arq).',
    },
    {
      year: '2024',
      title: '1° Premio — Olimpiadas de la Construcción INET',
      detail: 'Proyecto ganador "Centro Cultural Libertador" (con @vasu.arquitectura).',
    },
  ];

  return (
    <section id="info" className="py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#222228] mb-10">
          <div>
            <span className="tech-label text-[#6E6E77]">03 / Perfil y Contacto</span>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#222228] mt-2 m-0">
              Info
            </h2>
          </div>
          <span className="brand-signature text-xs text-[#6E6E77]">
            Ignacio Luca Tovagliari.
          </span>
        </div>

        {/* Layout de 2 columnas: Izquierda bio + foto / Derecha contacto, formación y premios */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Columna Izquierda: Foto + Bio */}
          <div className="lg:col-span-5 sheet-surface p-6 sm:p-8 flex flex-col gap-6">
            <div className="aspect-square w-full overflow-hidden border border-[#D8D8DC] bg-white">
              <img
                src="/images/logo-ilt-arq.jpg"
                alt="Identidad ILT ARQ — Ignacio Luca Tovagliari"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <span className="tech-label text-[#6E6E77]">Biografía</span>
              <h3 className="font-semibold text-xl text-[#222228] mt-2 mb-3">
                Ignacio Luca Tovagliari
              </h3>
              <div className="flex flex-col gap-3 text-[14px] font-normal leading-[1.75] text-[#222228]/90">
                <p className="m-0">
                  Maestro Mayor de Obras y estudiante de Arquitectura en{' '}
                  <strong>FADU UBA</strong> (Buenos Aires, Argentina).
                </p>
                <p className="m-0">
                  Este archivo documenta proyectos académicos y profesionales, remodelaciones,
                  visualizaciones 3D, exploraciones morfológicas y estudios críticos de obras y
                  arquitectos bajo la identidad <strong>ILT / ARQ.</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Contacto + Copiar Correo + Formación + Premios */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Contacto directo */}
            <div className="sheet-surface p-6 sm:p-8">
              <div className="pb-3 border-b border-[#222228] flex items-center justify-between">
                <span className="tech-label text-[#222228]">Contacto</span>
                <span className="tech-label text-[#6E6E77]">Buenos Aires · AR</span>
              </div>

              <div className="divide-y divide-[#D8D8DC]">
                <div className="py-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="tech-label text-[#6E6E77]">Correo electrónico</div>
                    <div className="font-medium text-sm text-[#222228] mt-1">{CONTACT_EMAIL}</div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`tech-label inline-flex items-center gap-2 border border-[#222228] px-4 py-2.5 cursor-pointer transition-colors duration-150 ${
                      copied
                        ? 'bg-[#222228] text-white'
                        : 'bg-white text-[#222228] hover:bg-[#222228] hover:text-white'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check size={13} /> Correo copiado
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Copiar correo
                      </>
                    )}
                  </button>
                </div>

                <a
                  href="https://www.instagram.com/ilt_arq/"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3.5 px-2 -mx-2 flex items-center justify-between hover:bg-[#222228] hover:text-white transition-colors duration-150 group"
                >
                  <span className="tech-label text-[#6E6E77] group-hover:text-white/75">
                    Instagram Archivo
                  </span>
                  <span className="text-sm font-medium inline-flex items-center gap-1">
                    @ilt_arq <ArrowUpRight size={14} />
                  </span>
                </a>

                <a
                  href="https://www.instagram.com/nachootova/"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3.5 px-2 -mx-2 flex items-center justify-between hover:bg-[#222228] hover:text-white transition-colors duration-150 group"
                >
                  <span className="tech-label text-[#6E6E77] group-hover:text-white/75">
                    Instagram Personal
                  </span>
                  <span className="text-sm font-medium inline-flex items-center gap-1">
                    @nachootova <ArrowUpRight size={14} />
                  </span>
                </a>
              </div>
            </div>

            {/* Formación */}
            <div className="sheet-surface p-6 sm:p-8">
              <div className="pb-3 border-b border-[#222228]">
                <span className="tech-label text-[#222228]">Formación</span>
              </div>
              <div className="divide-y divide-[#D8D8DC]">
                {education.map((ed) => (
                  <div
                    key={ed.title}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-[112px_1fr] gap-1.5 sm:gap-4"
                  >
                    <span className="tech-label text-[#6E6E77] pt-0.5">{ed.period}</span>
                    <div>
                      <div className="font-semibold text-[14px] text-[#222228]">{ed.title}</div>
                      <div className="text-xs text-[#6E6E77] mt-0.5">{ed.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reconocimientos */}
            <div className="sheet-surface p-6 sm:p-8">
              <div className="pb-3 border-b border-[#222228]">
                <span className="tech-label text-[#222228]">Reconocimientos y Concursos</span>
              </div>
              <div className="divide-y divide-[#D8D8DC]">
                {awards.map((aw) => (
                  <div
                    key={aw.title}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-[112px_1fr] gap-1.5 sm:gap-4"
                  >
                    <span className="tech-label text-[#6E6E77] pt-0.5">{aw.year}</span>
                    <div>
                      <div className="font-semibold text-[14px] text-[#222228]">{aw.title}</div>
                      <div className="text-xs text-[#6E6E77] mt-0.5">{aw.detail}</div>
                    </div>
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

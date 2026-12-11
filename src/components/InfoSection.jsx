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

  const tools = [
    'AutoCAD',
    'Revit BIM',
    'SketchUp',
    'Rhino / Grasshopper',
    'Lumion',
    'D5 / Corona',
    'Photoshop',
    'Illustrator',
  ];

  const education = [
    {
      period: '2025 — ACT.',
      title: 'Arquitectura · FADU UBA',
      detail: 'Estudiante de Arquitectura en la Universidad de Buenos Aires.',
    },
    {
      period: 'TÍTULO',
      title: 'Maestro Mayor de Obras (MMO)',
      detail: 'Formación técnica en documentación, cómputo y proyecto arquitectónico.',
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
    <section id="info" className="py-16 sm:py-20 scroll-mt-[72px]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[#F7F7F7] border border-[#CCCCCC] border-b-[#1A1A1E] p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="tech-label text-[#66666A]">Perfil Académico y Contacto</span>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#1A1A1E] mt-2 m-0">
              Info
            </h2>
          </div>
          <span className="brand-signature text-xs text-[#66666A]">
            Ignacio Luca Tovagliari.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Columna Izquierda: Logo + Bio + Enfoque + Herramientas */}
          <div className="lg:col-span-5 bg-[#F7F7F7] border border-[#CCCCCC] p-6 sm:p-8 flex flex-col gap-6">
            <div className="aspect-square w-full overflow-hidden border border-[#CCCCCC] bg-white p-8 flex items-center justify-center">
              <img
                src="/logo-hero.png"
                alt="ILT ARQ — Ignacio Luca Tovagliari"
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>

            <div>
              <span className="tech-label text-[#66666A]">Biografía y Enfoque</span>
              <h3 className="font-semibold text-xl text-[#1A1A1E] mt-2 mb-3">
                Ignacio Luca Tovagliari
              </h3>
              <div className="flex flex-col gap-3 text-[14px] font-normal leading-[1.75] text-[#1A1A1E]/90">
                <p className="m-0">
                  Estudiante de Arquitectura en <strong>FADU UBA</strong> y Maestro Mayor de Obras
                  (Buenos Aires, Argentina).
                </p>
                <p className="m-0">
                  Este archivo reúne trabajos de taller, concursos, estudios morfológicos, cortes y
                  representación arquitectónica junto con lecturas de historia y referentes
                  publicadas en <strong>@ILT_ARQ</strong>.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#CCCCCC]">
              <span className="tech-label text-[#66666A] block mb-2.5">Herramientas</span>
              <div className="flex flex-wrap gap-1.5">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="tech-label border border-[#CCCCCC] px-2.5 py-1 text-[#1A1A1E] bg-white"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Columna Derecha: Contacto + Copiar Correo + Formación + Concursos */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-[#F7F7F7] border border-[#CCCCCC] p-6 sm:p-8">
              <div className="pb-3 border-b border-[#1A1A1E] flex items-center justify-between">
                <span className="tech-label text-[#1A1A1E]">Contacto</span>
                <span className="tech-label text-[#66666A]">Buenos Aires · AR</span>
              </div>

              <div className="divide-y divide-[#CCCCCC]">
                <div className="py-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="tech-label text-[#66666A]">Correo electrónico</div>
                    <div className="font-medium text-sm text-[#1A1A1E] mt-1">{CONTACT_EMAIL}</div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`tech-label inline-flex items-center gap-2 border border-[#1A1A1E] px-4 py-2.5 cursor-pointer transition-colors duration-150 ${
                      copied
                        ? 'bg-[#1A1A1E] text-white'
                        : 'bg-white text-[#1A1A1E] hover:bg-[#1A1A1E] hover:text-white'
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
                  className="py-3.5 px-2 -mx-2 flex items-center justify-between hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150 group"
                >
                  <span className="tech-label text-[#66666A] group-hover:text-white/75">
                    Instagram Archivo
                  </span>
                  <span className="text-sm font-medium inline-flex items-center gap-1">
                    @ILT_ARQ <ArrowUpRight size={14} />
                  </span>
                </a>

                <a
                  href="https://www.instagram.com/nachootova/"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3.5 px-2 -mx-2 flex items-center justify-between hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150 group"
                >
                  <span className="tech-label text-[#66666A] group-hover:text-white/75">
                    Instagram Personal
                  </span>
                  <span className="text-sm font-medium inline-flex items-center gap-1">
                    @nachootova <ArrowUpRight size={14} />
                  </span>
                </a>
              </div>
            </div>

            <div className="bg-[#F7F7F7] border border-[#CCCCCC] p-6 sm:p-8">
              <div className="pb-3 border-b border-[#1A1A1E]">
                <span className="tech-label text-[#1A1A1E]">Formación</span>
              </div>
              <div className="divide-y divide-[#CCCCCC]">
                {education.map((ed) => (
                  <div
                    key={ed.title}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-[112px_1fr] gap-1.5 sm:gap-4"
                  >
                    <span className="tech-label text-[#66666A] pt-0.5">{ed.period}</span>
                    <div>
                      <div className="font-semibold text-[14px] text-[#1A1A1E]">{ed.title}</div>
                      <div className="text-xs text-[#66666A] mt-0.5">{ed.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F7F7F7] border border-[#CCCCCC] p-6 sm:p-8">
              <div className="pb-3 border-b border-[#1A1A1E]">
                <span className="tech-label text-[#1A1A1E]">Concursos y Distinciones</span>
              </div>
              <div className="divide-y divide-[#CCCCCC]">
                {awards.map((aw) => (
                  <div
                    key={aw.title}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-[112px_1fr] gap-1.5 sm:gap-4"
                  >
                    <span className="tech-label text-[#66666A] pt-0.5">{aw.year}</span>
                    <div>
                      <div className="font-semibold text-[14px] text-[#1A1A1E]">{aw.title}</div>
                      <div className="text-xs text-[#66666A] mt-0.5">{aw.detail}</div>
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

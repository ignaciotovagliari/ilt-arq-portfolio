import React, { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';

export function InfoSection() {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    tipo: 'Proyecto / Anteproyecto',
    mensaje: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const milestones = [
    {
      year: '2026',
      title: 'Mención Honorífica — Proyecto "NEXO"',
      desc: 'Concurso etapa facultad, Arquitectura 1 · FADU UBA (con @jcu_arq).',
    },
    {
      year: '2025—',
      title: 'Arquitectura · FADU UBA',
      desc: 'Formación proyectual, morfología (SRG Cátedra Misuraca) y documentación técnica.',
    },
    {
      year: '2024',
      title: '1° Premio — Olimpiadas de la Construcción INET',
      desc: 'Proyecto ganador "Centro Cultural Libertador" (con @vasu.arquitectura).',
    },
    {
      year: 'MMO',
      title: 'Maestro Mayor de Obras',
      desc: 'Base técnica en proyecto, dirección constructiva, cómputo y representación.',
    },
  ];

  const services = [
    {
      code: 'A-01',
      title: 'Proyectos y Anteproyectos',
      desc: 'Vivienda unifamiliar, colectiva y equipamiento con rigor espacial y técnico.',
    },
    {
      code: 'A-02',
      title: 'Remodelaciones e Interiorismo',
      desc: 'Reconfiguración funcional, materialidad sobria e iluminación natural.',
    },
    {
      code: 'A-03',
      title: 'Visualización y Renders',
      desc: 'Imágenes exteriores e interiores, axonometrías y láminas de presentación.',
    },
    {
      code: 'A-04',
      title: 'Documentación y Exploración',
      desc: 'Planos técnicos, detalles constructivos, modelado 3D y estudios geométricos.',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
          <p className="font-light tracking-[0.2em] text-xs uppercase text-[#6E6E77] m-0">
            Ignacio Luca Tovagliari. · Buenos Aires
          </p>
        </div>

        {/* Bloque 1: Perfil + Trayectoria */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-5 sheet-surface p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="tech-label text-[#6E6E77]">Declaración</span>
              <p className="font-semibold text-xl sm:text-2xl leading-snug text-[#222228] mt-3 mb-5">
                La arquitectura como archivo técnico donde la geometría, la luz y la historia
                construyen criterio.
              </p>
              <div className="flex flex-col gap-3.5 text-[14px] font-normal text-[#222228]/85 leading-relaxed">
                <p className="m-0">
                  Soy <strong>Ignacio Luca Tovagliari</strong>, Maestro Mayor de Obras y estudiante
                  de Arquitectura en <strong>FADU UBA</strong>.
                </p>
                <p className="m-0">
                  A través de <strong>ILT / ARQ.</strong> documento proyectos propios,
                  remodelaciones, renders y exploraciones morfológicas junto con análisis de obras y
                  referentes históricos.
                </p>
              </div>
            </div>

            <div className="border-t border-[#D8D8DC] pt-4 flex flex-col gap-2">
              <a
                href="https://www.instagram.com/ilt_arq/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2 border-b border-[#D8D8DC] hover:bg-[#222228] hover:text-white px-2 transition-colors group"
              >
                <span className="tech-label text-[#6E6E77] group-hover:text-white/75">
                  Instagram Archivo
                </span>
                <span className="text-[13px] font-medium inline-flex items-center gap-1">
                  @ilt_arq <ArrowUpRight size={14} />
                </span>
              </a>
              <a
                href="https://www.instagram.com/nachootova/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2 border-b border-[#D8D8DC] hover:bg-[#222228] hover:text-white px-2 transition-colors group"
              >
                <span className="tech-label text-[#6E6E77] group-hover:text-white/75">
                  Perfil Personal
                </span>
                <span className="text-[13px] font-medium inline-flex items-center gap-1">
                  @nachootova <ArrowUpRight size={14} />
                </span>
              </a>
              <div className="flex items-center justify-between py-2 px-2">
                <span className="tech-label text-[#6E6E77]">Base</span>
                <span className="text-[13px] font-normal text-[#222228]">
                  Buenos Aires, Argentina
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Trayectoria */}
            <div className="sheet-surface p-7 sm:p-8">
              <span className="tech-label text-[#6E6E77]">Trayectoria y Reconocimientos</span>
              <div className="mt-4 border-t border-[#222228]">
                {milestones.map((m) => (
                  <div
                    key={m.title}
                    className="grid grid-cols-[72px_1fr] gap-4 py-3.5 border-b border-[#D8D8DC] last:border-b-0"
                  >
                    <span className="tech-label text-[#6E6E77] pt-0.5">{m.year}</span>
                    <div>
                      <div className="font-semibold text-[14px] text-[#222228]">{m.title}</div>
                      <div className="font-normal text-xs text-[#6E6E77] mt-0.5">{m.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Áreas de trabajo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((s) => (
                <div key={s.code} className="sheet-surface p-5">
                  <span className="tech-label text-[#6E6E77]">{s.code}</span>
                  <h3 className="font-semibold text-[14.5px] text-[#222228] mt-1.5 mb-1">
                    {s.title}
                  </h3>
                  <p className="font-normal text-xs text-[#6E6E77] leading-relaxed m-0">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bloque 2: Formulario de consulta */}
        <div className="sheet-surface p-7 sm:p-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="tech-label text-[#6E6E77]">Contacto Directo</span>
              <h3 className="font-bold text-2xl text-[#222228] mt-2 mb-3">
                Iniciar una consulta
              </h3>
              <p className="font-normal text-[13.5px] text-[#6E6E77] leading-relaxed m-0">
                Disponible para proyectos de arquitectura, remodelaciones, visualización 3D y
                colaboraciones técnicas con estudios.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="nombre" className="tech-label text-[#6E6E77]">
                  Nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  required
                  placeholder="Tu nombre o estudio"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className="w-full border border-[#D8D8DC] bg-white px-3.5 py-2.5 text-sm text-[#222228] focus:outline-none focus:border-[#222228]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="tech-label text-[#6E6E77]">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="nombre@estudio.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-[#D8D8DC] bg-white px-3.5 py-2.5 text-sm text-[#222228] focus:outline-none focus:border-[#222228]"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="tipo" className="tech-label text-[#6E6E77]">
                  Motivo de consulta
                </label>
                <select
                  id="tipo"
                  value={form.tipo}
                  onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                  className="w-full border border-[#D8D8DC] bg-white px-3.5 py-2.5 text-sm text-[#222228] focus:outline-none focus:border-[#222228]"
                >
                  <option>Proyecto / Anteproyecto</option>
                  <option>Remodelación / Interiorismo</option>
                  <option>Renders / Visualización 3D</option>
                  <option>Colaboración / Consulta general</option>
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="mensaje" className="tech-label text-[#6E6E77]">
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  rows={4}
                  required
                  placeholder="Contame brevemente sobre el espacio, ubicación o idea..."
                  value={form.mensaje}
                  onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                  className="w-full border border-[#D8D8DC] bg-white px-3.5 py-2.5 text-sm text-[#222228] focus:outline-none focus:border-[#222228]"
                />
              </div>

              {submitted && (
                <div
                  role="status"
                  className="sm:col-span-2 border border-[#222228] bg-[#222228] text-white px-4 py-3 text-xs leading-relaxed"
                >
                  Gracias, {form.nombre}. Consulta registrada en vista local. Cuando publiquemos el
                  sitio la conectamos a tu casilla o Formspree.
                </div>
              )}

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  className="tech-label inline-flex items-center gap-2 bg-[#222228] text-white border border-[#222228] px-6 py-3 cursor-pointer hover:bg-white hover:text-[#222228] transition-colors"
                >
                  Enviar consulta
                  <Send size={13} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

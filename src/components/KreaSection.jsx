import React from 'react';
import { asset } from '../utils/asset';

export function KreaSection() {
  return (
    <section
      id="krea3d"
      aria-label="krea3d.estudio — Impresión 3D y Maquetas Arquitectónicas"
      className="w-full bg-[var(--bg)] text-[var(--fg)] border-t border-b border-[var(--fg)]"
    >
      {/* Cinta superior técnica (estilo catálogo Krea3D) */}
      <div className="w-full border-b border-[var(--fg)] px-4 md:px-8 py-2 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="inline-block w-[6px] h-[6px] bg-[#E6562B] shrink-0"
        />
        <p className="m-0 font-medium text-[10px] tracking-[0.2em] uppercase text-[var(--fg)] leading-relaxed">
          IMPRESIÓN 3D &nbsp;·&nbsp; MAQUETAS ARQUITECTÓNICAS &nbsp;·&nbsp; PROTOTIPADO &nbsp;·&nbsp; DISEÑO A MEDIDA
        </p>
      </div>

      {/* Cuerpo compacto dividido por línea de 1px en desktop y apilado en mobile */}
      <div className="w-full grid grid-cols-1 md:grid-cols-[1fr_auto] divide-y md:divide-y-0 md:divide-x divide-[var(--fg)]">
        {/* Columna izquierda: Logo + título + bajada */}
        <div className="px-4 md:px-8 py-10 flex items-start sm:items-center gap-4 sm:gap-5">
          <img
            src={asset('/krea3d-logo.png')}
            alt="krea3d.estudio"
            loading="lazy"
            className="w-14 h-14 sm:w-16 sm:h-16 object-cover block shrink-0 border border-[var(--fg)]"
          />

          <div className="min-w-0">
            <h2 className="m-0 font-semibold text-[16px] tracking-[0.04em] text-[var(--fg)] leading-tight lowercase">
              krea3d.estudio
            </h2>
            <p className="mt-1.5 mb-0 max-w-lg font-light text-[12px] leading-[1.65] text-[var(--muted)]">
              Impresión 3D, prototipado y maquetas arquitectónicas a partir de tu diseño, plano o archivo 3D.
            </p>
          </div>
        </div>

        {/* Columna derecha: Accesos directos minimalistas */}
        <div className="px-4 md:px-8 py-8 md:py-10 flex flex-wrap md:flex-col items-stretch sm:items-center md:items-end justify-start md:justify-center gap-2.5 shrink-0">
          <a
            href="https://krea3destudio.github.io/CATALOGO-KREA/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-medium text-[10px] tracking-[0.18em] uppercase px-4 py-2.5 bg-[#E6562B] text-white border border-[#E6562B] hover:bg-transparent hover:text-[#E6562B] transition-colors duration-150 whitespace-nowrap"
          >
            VER CATÁLOGO →
          </a>
          <a
            href="https://www.instagram.com/krea3d.estudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-medium text-[10px] tracking-[0.18em] uppercase px-4 py-2.5 bg-transparent text-[var(--fg)] border border-[var(--fg)] hover:border-[#E6562B] hover:text-[#E6562B] transition-colors duration-150 whitespace-nowrap"
          >
            @KREA3D.ESTUDIO
          </a>
        </div>
      </div>
    </section>
  );
}

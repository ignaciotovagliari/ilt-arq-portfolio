import React from 'react';
import { IltLogo } from './IltLogo';

const FILTER_LABELS = [
  'TODO',
  'PROYECTOS',
  'CONCURSOS',
  'EXPLORACIONES MORFOLÓGICAS',
  'RENDERS',
];

export function Header({
  activeFilter,
  onSelectFilter,
  activePost,
  activeInfo,
  activeAprender,
  onNavigateHome,
  onNavigateInfo,
  onNavigateAprender,
  inverted,
  onTogglePolarity,
}) {
  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)] border-b border-[var(--rule)]">
      <div className="w-full px-4 md:px-8 min-h-12 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {/* Izquierda: monograma SVG compacto */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          aria-label="Inicio ILT ΛRQ."
          className="inline-flex items-center shrink-0"
        >
          <IltLogo size={22} color="var(--fg)" />
        </a>

        {/* Centro: filtros de apartados con inversión a bloque sólido */}
        <nav
          aria-label="Apartados"
          className="order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center justify-start md:justify-center gap-x-2 gap-y-1"
        >
          {FILTER_LABELS.map((label) => {
            const isActive = !activePost && !activeInfo && !activeAprender && activeFilter === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => onSelectFilter(label)}
                className={`font-medium text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 border-0 cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'bg-[var(--fg)] text-[var(--bg)]'
                    : 'bg-transparent text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
                }`}
              >
                {label}
              </button>
            );
          })}

          <a
            href="#/aprender"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAprender();
            }}
            className={`font-medium text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 transition-colors duration-150 ${
              activeAprender
                ? 'bg-[var(--fg)] text-[var(--bg)]'
                : 'bg-transparent text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
            }`}
          >
            APRENDER
          </a>
        </nav>

        {/* Derecha: INFO, @ILT_ARQ e interruptor de polaridad INVERTIR */}
        <div className="order-2 md:order-3 flex items-center gap-3 shrink-0">
          <a
            href="#/info"
            onClick={(e) => {
              e.preventDefault();
              onNavigateInfo();
            }}
            className={`font-normal text-[10px] tracking-[0.18em] uppercase px-1.5 py-0.5 transition-colors duration-150 ${
              activeInfo
                ? 'bg-[var(--fg)] text-[var(--bg)]'
                : 'text-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]'
            }`}
          >
            INFO
          </a>
          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[var(--fg)] px-1.5 py-0.5 hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150"
          >
            @ILT_ARQ
          </a>
          <button
            type="button"
            onClick={onTogglePolarity}
            aria-pressed={inverted}
            aria-label="Invertir polaridad blanco y negro"
            className="inline-flex items-center gap-1.5 font-medium text-[10px] tracking-[0.18em] uppercase text-[var(--fg)] px-1.5 py-0.5 bg-transparent border-0 cursor-pointer hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150"
          >
            <span
              aria-hidden="true"
              className="inline-flex w-[10px] h-[10px] border border-current shrink-0"
            >
              <span
                className={`w-1/2 h-full ${inverted ? 'bg-transparent' : 'bg-current'}`}
              />
              <span
                className={`w-1/2 h-full ${inverted ? 'bg-current' : 'bg-transparent'}`}
              />
            </span>
            <span>INVERTIR</span>
          </button>
        </div>
      </div>
    </header>
  );
}

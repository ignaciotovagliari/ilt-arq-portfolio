import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IltLogo } from './IltLogo';

export function Header({
  activePost,
  activeInfo,
  onNavigateHome,
  onNavigateInfo,
  onNavigateSection,
  inverted,
  onTogglePolarity,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleJump = (sectionId) => {
    setMenuOpen(false);
    onNavigateSection?.(sectionId);
  };

  const handleInfo = () => {
    setMenuOpen(false);
    onNavigateInfo?.();
  };

  const handleHome = () => {
    setMenuOpen(false);
    onNavigateHome?.();
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-5xl mx-auto pointer-events-auto">
        <div className="h-[50px] px-3 sm:px-4 rounded-full backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--border)] shadow-[0_6px_24px_rgba(0,0,0,0.06)] flex items-center justify-between gap-3">
          {/* Izquierda: Monograma */}
          <button
            type="button"
            onClick={handleHome}
            aria-label="Volver al inicio"
            className="inline-flex items-center gap-2 pl-1 pr-2 py-1 rounded-full bg-transparent border-0 cursor-pointer hover:opacity-70 transition-opacity"
          >
            <IltLogo size={18} color="var(--fg)" />
            <span className="font-semibold text-[11px] tracking-[0.14em] uppercase text-[var(--fg)] whitespace-nowrap">
              ILT / ΛRQ.
            </span>
          </button>

          {/* Centro: Solo 3 accesos esenciales */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-1"
          >
            <button
              type="button"
              onClick={() => handleJump('proyectos')}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer border-0 ${
                !activePost && !activeInfo
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'bg-transparent text-[var(--accent)] hover:text-[var(--fg)]'
              }`}
            >
              Obras
            </button>
            <button
              type="button"
              onClick={() => handleJump('bitacora')}
              className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.08em] uppercase bg-transparent text-[var(--accent)] hover:text-[var(--fg)] transition-colors cursor-pointer border-0"
            >
              Bitácora
            </button>
            <button
              type="button"
              onClick={handleInfo}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.08em] uppercase transition-colors cursor-pointer border-0 ${
                activeInfo
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'bg-transparent text-[var(--accent)] hover:text-[var(--fg)]'
              }`}
            >
              Info
            </button>
          </nav>

          {/* Derecha: Polaridad + Menú móvil */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onTogglePolarity}
              aria-pressed={inverted}
              aria-label={inverted ? 'Cambiar a modo positivo' : 'Cambiar a modo negativo'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface-subtle)] text-[var(--fg)] border border-[var(--border)] text-[10px] font-medium tracking-[0.12em] uppercase hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="inline-block w-2.5 h-2.5 rounded-full border border-[var(--fg)] shrink-0"
                style={{
                  background: inverted
                    ? 'linear-gradient(90deg, #FFFFFF 50%, #0D0D10 50%)'
                    : 'linear-gradient(90deg, #0D0D10 50%, #FFFFFF 50%)',
                }}
              />
              <span className="hidden sm:inline">{inverted ? 'POSITIVO' : 'NEGATIVO'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--fg)] text-[var(--bg)] border-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Menú móvil minimalista */}
        {menuOpen && (
          <div className="md:hidden mt-2 p-2.5 rounded-3xl backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--border)] shadow-[0_16px_40px_rgba(0,0,0,0.12)] flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleJump('proyectos')}
              className="w-full text-left px-4 py-3 rounded-2xl text-[12px] font-medium tracking-[0.1em] uppercase text-[var(--fg)] hover:bg-[var(--surface-subtle)] bg-transparent border-0 cursor-pointer"
            >
              Obras
            </button>
            <button
              type="button"
              onClick={() => handleJump('bitacora')}
              className="w-full text-left px-4 py-3 rounded-2xl text-[12px] font-medium tracking-[0.1em] uppercase text-[var(--fg)] hover:bg-[var(--surface-subtle)] bg-transparent border-0 cursor-pointer"
            >
              Bitácora
            </button>
            <button
              type="button"
              onClick={handleInfo}
              className="w-full text-left px-4 py-3 rounded-2xl text-[12px] font-medium tracking-[0.1em] uppercase text-[var(--fg)] hover:bg-[var(--surface-subtle)] bg-transparent border-0 cursor-pointer"
            >
              Info
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

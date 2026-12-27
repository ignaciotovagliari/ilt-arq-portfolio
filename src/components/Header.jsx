import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
      <div className="max-w-6xl mx-auto pointer-events-auto">
        <div className="h-[52px] sm:h-[56px] px-3 sm:px-4 rounded-full backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-[0_10px_34px_rgba(0,0,0,0.08)] flex items-center justify-between gap-3">
          {/* Izquierda: Logo + Brand */}
          <button
            type="button"
            onClick={handleHome}
            aria-label="Volver al inicio"
            className="inline-flex items-center gap-2.5 pl-1.5 pr-2 py-1 rounded-full bg-transparent border-0 cursor-pointer hover:opacity-75 transition-opacity"
          >
            <IltLogo size={20} color="var(--fg)" />
            <span className="font-semibold text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-[var(--fg)] whitespace-nowrap">
              ILT / ΛRQ.
            </span>
          </button>

          {/* Centro: Navegación limpia (Desktop) */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-1"
          >
            <button
              type="button"
              onClick={() => handleJump('proyectos')}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.1em] uppercase transition-colors cursor-pointer border-0 ${
                !activePost && !activeInfo
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'bg-transparent text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              Obras
            </button>
            <button
              type="button"
              onClick={() => handleJump('bitacora')}
              className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.1em] uppercase bg-transparent text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer border-0"
            >
              Bitácora
            </button>
            <button
              type="button"
              onClick={() => handleJump('krea3d')}
              className="px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.1em] uppercase bg-transparent text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer border-0"
            >
              Krea 3D
            </button>
            <button
              type="button"
              onClick={handleInfo}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-[0.1em] uppercase transition-colors cursor-pointer border-0 ${
                activeInfo
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'bg-transparent text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-subtle)]'
              }`}
            >
              Info
            </button>
          </nav>

          {/* Derecha: Polaridad + CTA Instagram + Menú móvil */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onTogglePolarity}
              aria-pressed={inverted}
              aria-label={inverted ? 'Cambiar a modo positivo' : 'Cambiar a modo negativo'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface-subtle)] text-[var(--fg)] border border-[var(--border)] text-[10px] font-medium tracking-[0.14em] uppercase hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="inline-block w-2.5 h-2.5 rounded-full border border-[var(--fg)] overflow-hidden shrink-0"
                style={{
                  background: inverted
                    ? 'linear-gradient(90deg, #FFFFFF 50%, #0A0A0D 50%)'
                    : 'linear-gradient(90deg, #0A0A0D 50%, #FFFFFF 50%)',
                }}
              />
              <span className="hidden sm:inline">{inverted ? 'POSITIVO' : 'NEGATIVO'}</span>
            </button>

            <a
              href="https://www.instagram.com/ilt_arq/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[var(--fg)] text-[var(--bg)] text-[11px] font-semibold tracking-[0.08em] uppercase hover:opacity-85 transition-opacity whitespace-nowrap"
            >
              @ILT_ARQ
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--fg)] text-[var(--bg)] border-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Drawer móvil esmerilado */}
        {menuOpen && (
          <div className="md:hidden mt-2 p-3 rounded-3xl backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] shadow-[0_20px_50px_rgba(0,0,0,0.16)] flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleJump('proyectos')}
              className="w-full text-left px-4 py-3 rounded-2xl text-[12px] font-semibold tracking-[0.12em] uppercase text-[var(--fg)] hover:bg-[var(--surface-subtle)] bg-transparent border-0 cursor-pointer"
            >
              Obras
            </button>
            <button
              type="button"
              onClick={() => handleJump('bitacora')}
              className="w-full text-left px-4 py-3 rounded-2xl text-[12px] font-semibold tracking-[0.12em] uppercase text-[var(--fg)] hover:bg-[var(--surface-subtle)] bg-transparent border-0 cursor-pointer"
            >
              Bitácora
            </button>
            <button
              type="button"
              onClick={() => handleJump('krea3d')}
              className="w-full text-left px-4 py-3 rounded-2xl text-[12px] font-semibold tracking-[0.12em] uppercase text-[var(--fg)] hover:bg-[var(--surface-subtle)] bg-transparent border-0 cursor-pointer"
            >
              Krea 3D Estudio
            </button>
            <button
              type="button"
              onClick={handleInfo}
              className="w-full text-left px-4 py-3 rounded-2xl text-[12px] font-semibold tracking-[0.12em] uppercase text-[var(--fg)] hover:bg-[var(--surface-subtle)] bg-transparent border-0 cursor-pointer"
            >
              Info &amp; Perfil
            </button>
            <div className="pt-2 mt-1 border-t border-[var(--border)] flex items-center justify-between gap-2 px-2">
              <button
                type="button"
                onClick={onTogglePolarity}
                className="px-3.5 py-2 rounded-full bg-[var(--surface-subtle)] text-[var(--fg)] text-[10px] font-medium tracking-[0.14em] uppercase border border-[var(--border)] cursor-pointer"
              >
                {inverted ? 'MODO POSITIVO' : 'MODO NEGATIVO'}
              </button>
              <a
                href="https://www.instagram.com/ilt_arq/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[var(--fg)] text-[var(--bg)] text-[11px] font-semibold tracking-[0.1em] uppercase"
              >
                @ILT_ARQ <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

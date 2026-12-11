import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IltLogo } from './IltLogo';

export function Header({ viewMode, onChangeViewMode, activeDossier, onCloseDossier }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#archivo', label: 'ARCHIVO' },
    { href: '#colaboraciones', label: 'COLABORACIONES' },
    { href: '#bitacora', label: 'BITÁCORA IG' },
    { href: '#info', label: 'INFO' },
  ];

  const handleNavClick = (href) => {
    setMenuOpen(false);
    if (activeDossier) {
      onCloseDossier();
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const handleSelectView = (mode) => {
    onChangeViewMode(mode);
    if (activeDossier) {
      onCloseDossier();
    }
    setTimeout(() => {
      const el = document.getElementById('archivo');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/88 backdrop-blur-[2px] border-b border-[#D8D8DC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Izquierda: Monograma compacto + Ignacio Luca Tovagliari. */}
        <a
          href="#portada"
          onClick={(e) => {
            if (activeDossier) {
              e.preventDefault();
              onCloseDossier();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            setMenuOpen(false);
          }}
          className="inline-flex items-center gap-3 justify-self-start"
        >
          <IltLogo size={34} />
          <span className="brand-signature text-[11px] sm:text-[12px] text-[#222228] whitespace-nowrap">
            Ignacio Luca Tovagliari.
          </span>
        </a>

        {/* Centro: ARCHIVO / COLABORACIONES / BITÁCORA IG / INFO */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-5 justify-self-center"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNavClick(item.href)}
              className="tech-label text-[#6E6E77] hover:bg-[#222228] hover:text-white px-2.5 py-1.5 transition-colors duration-150 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Derecha: Selector técnico [ ÍNDICE | GRILLA ] */}
        <div className="hidden lg:flex items-center justify-self-end">
          <div
            role="group"
            aria-label="Selector de vista del archivo"
            className="inline-flex items-center border border-[#222228] bg-white"
          >
            <button
              type="button"
              onClick={() => handleSelectView('index')}
              aria-pressed={viewMode === 'index'}
              className={`tech-label px-3.5 py-2 cursor-pointer transition-colors duration-150 ${
                viewMode === 'index'
                  ? 'bg-[#222228] text-white'
                  : 'bg-white text-[#222228] hover:bg-[#222228] hover:text-white'
              }`}
            >
              ÍNDICE
            </button>
            <span className="w-px self-stretch bg-[#222228]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleSelectView('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`tech-label px-3.5 py-2 cursor-pointer transition-colors duration-150 ${
                viewMode === 'grid'
                  ? 'bg-[#222228] text-white'
                  : 'bg-white text-[#222228] hover:bg-[#222228] hover:text-white'
              }`}
            >
              GRILLA
            </button>
          </div>
        </div>

        {/* Botón móvil / tablet */}
        <button
          type="button"
          className="lg:hidden justify-self-end border border-[#222228] p-2 text-[#222228] hover:bg-[#222228] hover:text-white transition-colors duration-150 cursor-pointer"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Menú móvil / tablet */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#D8D8DC] bg-white px-5 py-5 flex flex-col gap-4">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className="tech-label text-[#222228] py-2.5 border-b border-[#D8D8DC] hover:bg-[#222228] hover:text-white px-2 transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="tech-label text-[#6E6E77]">Vista</span>
            <div className="inline-flex border border-[#222228]">
              <button
                type="button"
                onClick={() => {
                  handleSelectView('index');
                  setMenuOpen(false);
                }}
                className={`tech-label px-3.5 py-2 cursor-pointer transition-colors duration-150 ${
                  viewMode === 'index' ? 'bg-[#222228] text-white' : 'bg-white text-[#222228]'
                }`}
              >
                ÍNDICE
              </button>
              <span className="w-px self-stretch bg-[#222228]" />
              <button
                type="button"
                onClick={() => {
                  handleSelectView('grid');
                  setMenuOpen(false);
                }}
                className={`tech-label px-3.5 py-2 cursor-pointer transition-colors duration-150 ${
                  viewMode === 'grid' ? 'bg-[#222228] text-white' : 'bg-white text-[#222228]'
                }`}
              >
                GRILLA
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

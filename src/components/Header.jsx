import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IltLogo } from './IltLogo';

export function Header({ viewMode, onChangeViewMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#archivo', label: 'Archivo' },
    { href: '#bitacora', label: 'Bitácora IG' },
    { href: '#info', label: 'Info' },
  ];

  const handleSelectView = (mode) => {
    onChangeViewMode(mode);
    const el = document.getElementById('archivo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-[2px] border-b border-[#D8D8DC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Izquierda: Monograma compacto + Ignacio Luca Tovagliari. */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-3.5 justify-self-start group"
        >
          <IltLogo size={34} />
          <span className="font-light tracking-[0.2em] text-[12px] sm:text-[13px] text-[#222228] whitespace-nowrap">
            Ignacio Luca Tovagliari.
          </span>
        </a>

        {/* Centro: Navegación limpia */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 justify-self-center"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="tech-label text-[#6E6E77] hover:text-[#222228] transition-colors py-1 border-b border-transparent hover:border-[#222228]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Derecha: Selector de vista técnico [ ÍNDICE | GRILLA ] */}
        <div className="hidden md:flex items-center justify-self-end">
          <div
            role="group"
            aria-label="Selector de vista del archivo"
            className="inline-flex items-center border border-[#222228] bg-white"
          >
            <button
              type="button"
              onClick={() => handleSelectView('index')}
              aria-pressed={viewMode === 'index'}
              className={`tech-label px-3.5 py-2 cursor-pointer transition-colors ${
                viewMode === 'index'
                  ? 'bg-[#222228] text-white'
                  : 'bg-white text-[#222228] hover:bg-[#D8D8DC]/35'
              }`}
            >
              ÍNDICE
            </button>
            <span className="w-px self-stretch bg-[#222228]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleSelectView('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`tech-label px-3.5 py-2 cursor-pointer transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#222228] text-white'
                  : 'bg-white text-[#222228] hover:bg-[#D8D8DC]/35'
              }`}
            >
              GRILLA
            </button>
          </div>
        </div>

        {/* Botón móvil */}
        <button
          type="button"
          className="md:hidden justify-self-end border border-[#222228] p-2 text-[#222228] cursor-pointer"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Menú móvil desplegable */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#D8D8DC] bg-white px-5 py-5 flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="tech-label text-[#222228] py-1.5 border-b border-[#D8D8DC]"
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
                className={`tech-label px-3 py-1.5 cursor-pointer ${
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
                className={`tech-label px-3 py-1.5 cursor-pointer ${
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

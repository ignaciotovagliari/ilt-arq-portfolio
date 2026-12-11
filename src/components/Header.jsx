import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { IltLogo } from './IltLogo';

export function Header({ activePost, onClosePost }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#trabajos', label: 'TRABAJOS' },
    { href: '#colaboraciones', label: 'COLABORACIONES' },
    { href: '#info', label: 'INFO' },
  ];

  const handleNavClick = (href) => {
    setMenuOpen(false);
    if (activePost) {
      onClosePost();
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#EAEAEA]/95 backdrop-blur-[2px] border-b border-[#CCCCCC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        {/* Izquierda: monograma compacto fundido sobre #EAEAEA + Ignacio Luca Tovagliari. */}
        <a
          href="#portada"
          onClick={(e) => {
            if (activePost) {
              e.preventDefault();
              onClosePost();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            setMenuOpen(false);
          }}
          className="inline-flex items-center gap-3"
        >
          <IltLogo size={34} />
          <span className="brand-signature text-[11px] sm:text-[12px] text-[#1A1A1E] whitespace-nowrap">
            Ignacio Luca Tovagliari.
          </span>
        </a>

        {/* Derecha: TRABAJOS / COLABORACIONES / INFO / @ILT_ARQ */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNavClick(item.href)}
              className="tech-label text-[#66666A] hover:bg-[#1A1A1E] hover:text-white px-2.5 py-1.5 transition-colors duration-150 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="tech-label inline-flex items-center gap-1 border border-[#1A1A1E] bg-[#F7F7F7] text-[#1A1A1E] px-3 py-1.5 hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150 whitespace-nowrap"
          >
            @ILT_ARQ <ArrowUpRight size={13} />
          </a>
        </nav>

        {/* Botón móvil */}
        <button
          type="button"
          className="md:hidden border border-[#1A1A1E] p-2 text-[#1A1A1E] hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150 cursor-pointer"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#CCCCCC] bg-[#F7F7F7] px-5 py-5 flex flex-col">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNavClick(item.href)}
              className="tech-label text-[#1A1A1E] py-3 border-b border-[#CCCCCC] hover:bg-[#1A1A1E] hover:text-white px-2 transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            className="tech-label text-[#1A1A1E] py-3 px-2 inline-flex items-center justify-between hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150"
          >
            @ILT_ARQ <ArrowUpRight size={14} />
          </a>
        </div>
      )}
    </header>
  );
}

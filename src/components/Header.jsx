import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { IltLogo } from './IltLogo';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#archivo', label: 'Archivo' },
    { href: '#cuaderno', label: 'Obras y Arquitectos' },
    { href: '#sobre-mi', label: 'Sobre mí' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#inicio" className="brand-link" onClick={() => setMenuOpen(false)}>
          <IltLogo size={38} />
          <div className="brand-text">
            <span className="brand-name">ILT_ARQ</span>
            <span className="brand-sub">Ignacio Tovagliari · Archivo</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="https://www.instagram.com/ilt_arq/"
          target="_blank"
          rel="noreferrer"
          className="header-ig-btn"
        >
          @ilt_arq
          <ArrowUpRight size={14} />
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="https://www.instagram.com/ilt_arq/"
          target="_blank"
          rel="noreferrer"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          Instagram @ilt_arq ↗
        </a>
      </div>
    </header>
  );
}

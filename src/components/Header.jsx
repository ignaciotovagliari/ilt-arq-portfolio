import React from 'react';
import { IltLogo } from './IltLogo';

export function Header({ activePost, onClosePost }) {
  const handleNavigate = (href) => {
    if (activePost) {
      onClosePost();
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#EAEAEA]/95 backdrop-blur-[2px]">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 h-16 flex items-center justify-between gap-6">
        <a
          href="#portada"
          onClick={(e) => {
            if (activePost) {
              e.preventDefault();
              onClosePost();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Inicio ILT ARQ"
          className="inline-flex items-center hover:opacity-75 transition-opacity duration-200"
        >
          <IltLogo size={28} />
        </a>

        <nav aria-label="Navegación principal" className="flex items-center gap-6 sm:gap-9">
          <a
            href="#proyectos"
            onClick={() => handleNavigate('#proyectos')}
            className="font-normal text-[11px] tracking-[0.15em] uppercase text-[#7A7A80] hover:text-[#1A1A1E] transition-colors duration-200"
          >
            PROYECTOS
          </a>
          <a
            href="#info"
            onClick={() => handleNavigate('#info')}
            className="font-normal text-[11px] tracking-[0.15em] uppercase text-[#7A7A80] hover:text-[#1A1A1E] transition-colors duration-200"
          >
            INFO
          </a>
          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="font-normal text-[11px] tracking-[0.15em] uppercase text-[#7A7A80] hover:text-[#1A1A1E] transition-colors duration-200"
          >
            INSTAGRAM
          </a>
        </nav>
      </div>
    </header>
  );
}

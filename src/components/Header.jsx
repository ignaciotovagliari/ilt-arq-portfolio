import React from 'react';
import { IltLogo } from './IltLogo';

export function Header({ activePost, onClosePost }) {
  const handleInfoClick = () => {
    if (activePost) {
      onClosePost();
      setTimeout(() => {
        const el = document.getElementById('info');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#EAEAEA]/95">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 h-16 flex items-center justify-between gap-6">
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
          className="inline-flex items-center"
        >
          <IltLogo size={26} />
        </a>

        <nav aria-label="Navegación principal" className="flex items-center gap-8">
          <a
            href="#info"
            onClick={handleInfoClick}
            className="font-normal text-[11px] tracking-[0.18em] uppercase text-[#8E8E93] hover:text-[#1A1A1E]"
          >
            INFO
          </a>
          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="font-normal text-[11px] tracking-[0.18em] uppercase text-[#8E8E93] hover:text-[#1A1A1E]"
          >
            @ILT_ARQ
          </a>
        </nav>
      </div>
    </header>
  );
}

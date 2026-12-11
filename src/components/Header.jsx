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
    <header className="sticky top-0 z-40 bg-[#0E0E10]/90">
      <div className="w-full px-4 md:px-8 h-12 flex items-center justify-between gap-4">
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
          <IltLogo size={22} />
        </a>

        <nav aria-label="Navegación principal" className="flex items-center gap-6">
          <a
            href="#info"
            onClick={handleInfoClick}
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#6E6E75] hover:text-white"
          >
            INFO
          </a>
          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#6E6E75] hover:text-white"
          >
            @ILT_ARQ
          </a>
        </nav>
      </div>
    </header>
  );
}

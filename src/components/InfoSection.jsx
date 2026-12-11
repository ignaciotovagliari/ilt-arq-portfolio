import React, { useState } from 'react';

const CONTACT_EMAIL = 'ignaciotovagliari@gmail.com';

export function InfoSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="info"
      className="w-full bg-[var(--fg)] text-[var(--bg)] py-10 px-4 md:px-8 border-t border-[var(--rule-inv)] scroll-mt-12"
    >
      <div className="max-w-xl flex flex-col gap-3">
        <p className="font-light text-[12px] leading-[1.8] text-[var(--bg)] m-0">
          Ignacio Luca Tovagliari. Maestro Mayor de Obras y estudiante de Arquitectura en FADU UBA,
          Buenos Aires. Proyectos, concursos, intervenciones urbanas y colaboraciones.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`font-normal text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 border-0 cursor-pointer transition-colors duration-150 ${
              copied
                ? 'bg-[var(--bg)] text-[var(--fg)]'
                : 'bg-transparent text-[var(--bg)] hover:bg-[var(--bg)] hover:text-[var(--fg)]'
            }`}
          >
            {copied ? 'COPIADO' : CONTACT_EMAIL}
          </button>

          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[var(--muted)] px-2 py-0.5 hover:bg-[var(--bg)] hover:text-[var(--fg)] transition-colors duration-150"
          >
            @ILT_ARQ
          </a>
        </div>
      </div>
    </section>
  );
}

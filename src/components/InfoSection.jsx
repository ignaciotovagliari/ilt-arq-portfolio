import React, { useState } from 'react';

const CONTACT_EMAIL = 'contacto@iltarq.com';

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
    <section id="info" className="py-28 sm:py-36 scroll-mt-16">
      <div className="max-w-xl mx-auto px-6 text-center flex flex-col items-center gap-7">
        <h2 className="font-light text-sm sm:text-base tracking-[0.25em] uppercase text-[#1A1A1E] m-0">
          Ignacio Luca Tovagliari.
        </h2>

        <p className="font-light text-[13.5px] leading-[1.9] text-[#1A1A1E]/80 m-0">
          Maestro Mayor de Obras y estudiante de Arquitectura en FADU UBA, Buenos Aires. Este sitio
          reúne proyectos de taller, concursos, intervenciones urbanas, exploraciones y trabajos en
          colaboración publicados en @ILT_ARQ.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="font-normal text-[11px] tracking-[0.16em] uppercase text-[#1A1A1E] underline underline-offset-4 bg-transparent border-0 p-0 cursor-pointer hover:opacity-65 transition-opacity duration-200"
          >
            {copied ? 'CORREO COPIADO' : CONTACT_EMAIL}
          </button>

          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="font-normal text-[11px] tracking-[0.16em] uppercase text-[#7A7A80] hover:text-[#1A1A1E] transition-colors duration-200"
          >
            @ILT_ARQ ↗
          </a>
        </div>
      </div>
    </section>
  );
}

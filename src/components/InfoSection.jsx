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
    <section
      id="info"
      className="min-h-[60vh] flex items-center justify-center py-28 px-6 scroll-mt-16"
    >
      <div className="max-w-md mx-auto text-center flex flex-col items-center gap-6">
        <p className="font-light text-[13px] leading-[1.95] text-[#1A1A1E] m-0">
          Ignacio Luca Tovagliari. Maestro Mayor de Obras y estudiante de Arquitectura en FADU UBA,
          Buenos Aires. Proyectos, concursos, intervenciones urbanas y colaboraciones.
        </p>

        <div className="flex flex-col items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="font-normal text-[11px] tracking-[0.18em] uppercase text-[#1A1A1E] bg-transparent border-0 p-0 cursor-pointer"
          >
            {copied ? 'COPIADO' : CONTACT_EMAIL}
          </button>

          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noreferrer"
            className="font-normal text-[11px] tracking-[0.18em] uppercase text-[#8E8E93] hover:text-[#1A1A1E]"
          >
            @ILT_ARQ
          </a>
        </div>
      </div>
    </section>
  );
}

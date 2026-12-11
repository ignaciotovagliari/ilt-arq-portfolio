import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const CONTACT_EMAIL = 'contacto@iltarq.com';

export function InfoSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="info" className="py-16 sm:py-20 scroll-mt-[72px]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="pb-4 mb-8 border-b border-[#CCCCCC]">
          <h2 className="font-semibold text-base sm:text-lg tracking-[0.16em] uppercase text-[#1A1A1E] m-0">
            INFO
          </h2>
        </div>

        <div className="bg-[#F7F7F7] border border-[#CCCCCC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Izquierda: Breve presentación */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h3 className="font-light tracking-[0.2em] text-base sm:text-lg text-[#1A1A1E] m-0">
              Ignacio Luca Tovagliari.
            </h3>
            <p className="font-normal text-[14.5px] leading-[1.8] text-[#1A1A1E]/85 m-0 max-w-[56ch]">
              Maestro Mayor de Obras y estudiante de Arquitectura en FADU UBA, Buenos Aires. Esta
              muestra reúne proyectos académicos, concursos, exploraciones y trabajos en
              colaboración publicados en <strong>@ILT_ARQ</strong>.
            </p>
          </div>

          {/* Derecha: Copiar correo + enlace directo a @ILT_ARQ */}
          <div className="lg:col-span-5 flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-[#CCCCCC] pt-6 lg:pt-0 lg:pl-10">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#CCCCCC]">
              <span className="font-medium text-sm text-[#1A1A1E]">{CONTACT_EMAIL}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`tech-label inline-flex items-center gap-2 border border-[#1A1A1E] px-4 py-2 cursor-pointer transition-colors duration-150 ${
                  copied
                    ? 'bg-[#1A1A1E] text-white'
                    : 'bg-white text-[#1A1A1E] hover:bg-[#1A1A1E] hover:text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check size={13} /> Copiado
                  </>
                ) : (
                  <>
                    <Copy size={13} /> Copiar correo
                  </>
                )}
              </button>
            </div>

            <a
              href="https://www.instagram.com/ilt_arq/"
              target="_blank"
              rel="noreferrer"
              className="tech-label inline-flex items-center justify-between border border-[#1A1A1E] bg-[#1A1A1E] text-white px-4 py-3 hover:bg-white hover:text-[#1A1A1E] transition-colors duration-150"
            >
              <span>Instagram @ILT_ARQ</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

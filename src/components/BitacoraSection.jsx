import React from 'react';

export function BitacoraSection({ highlights, onOpenStory }) {
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <section
      id="bitacora"
      aria-label="Bitácora — Archivo de Proceso"
      className="w-full bg-[var(--bg)] text-[var(--fg)] border-t border-[var(--fg)]"
    >
      {/* Encabezado técnico de 10px */}
      <div className="w-full px-4 md:px-8 pt-6 pb-4">
        <h2 className="m-0 font-medium text-[10px] tracking-[0.22em] uppercase text-[var(--fg)]">
          BITÁCORA &nbsp;·&nbsp; ARCHIVO DE PROCESO
        </h2>
      </div>

      {/* Fila compacta de módulos cuadrados 1:1 con scroll horizontal limpio en mobile */}
      <div className="w-full px-4 md:px-8 pb-8 overflow-x-auto">
        <div className="flex items-start gap-4 w-max">
          {highlights.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenStory(item)}
              className="group w-24 sm:w-28 shrink-0 flex flex-col items-stretch text-left bg-transparent border-0 p-0 cursor-pointer"
            >
              <div className="aspect-square w-full overflow-hidden border border-[var(--fg)] bg-[var(--surface)]">
                <img
                  src={item.coverUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center block grayscale group-hover:grayscale-0 transition-[filter] duration-200"
                />
              </div>

              <span className="mt-2 font-medium text-[10px] tracking-[0.14em] uppercase text-[var(--fg)] leading-snug break-words">
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

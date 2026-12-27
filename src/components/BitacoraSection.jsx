import React from 'react';

export function BitacoraSection({ highlights, onOpenStory }) {
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <section
      id="bitacora"
      aria-label="Bitácora"
      className="w-full px-3 sm:px-5 pb-12 sm:pb-16 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto rounded-[24px] sm:rounded-[32px] obsidian-stage text-white border border-white/10 px-5 sm:px-9 py-9 sm:py-12">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="m-0 text-[clamp(1.35rem,2.6vw,1.9rem)] font-semibold tracking-[-0.02em] text-white">
            Bitácora
          </h2>
          <span className="text-[11px] font-normal text-white/50">
            Proceso y registro
          </span>
        </div>

        <div className="overflow-x-auto no-scrollbar -mx-1 px-1">
          <div className="flex items-stretch gap-3.5 w-max">
            {highlights.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenStory(item)}
                className="group relative w-[136px] sm:w-[158px] aspect-[4/5] shrink-0 rounded-2xl overflow-hidden bg-[#18181D] border border-white/10 hover:border-white/30 p-0 text-left cursor-pointer transition-all duration-300"
              >
                <img
                  src={item.coverUrl}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center block grayscale group-hover:grayscale-0 transition-all duration-400 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                />
                <span className="absolute inset-x-3 bottom-2.5 font-medium text-[10px] tracking-[0.12em] uppercase text-white leading-snug line-clamp-2">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

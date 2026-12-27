import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { asset } from '../utils/asset';

export function KreaSection() {
  return (
    <section
      id="krea3d"
      aria-label="krea3d.estudio"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-16 sm:pb-20 scroll-mt-20"
    >
      <div className="rounded-[24px] glass-panel px-5 sm:px-8 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <img
            src={asset('/krea3d-logo.png')}
            alt="krea3d.estudio"
            loading="lazy"
            className="w-12 h-12 rounded-xl object-cover block shrink-0 border border-black/10"
          />
          <div>
            <h2 className="m-0 font-semibold text-[15px] text-[var(--fg)] lowercase">
              krea3d.estudio
            </h2>
            <p className="mt-0.5 mb-0 text-[12.5px] font-normal text-[var(--accent)]">
              Impresión 3D, prototipado y maquetas arquitectónicas.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="https://krea-3d-estudio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0E0E10] text-white font-medium text-[11px] tracking-[0.08em] uppercase hover:opacity-85 transition-opacity"
          >
            Sitio web
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.instagram.com/krea3d.estudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/70 hover:bg-white text-[var(--fg)] border border-black/10 font-medium text-[11px] tracking-[0.08em] uppercase transition-colors"
          >
            @krea3d.estudio
          </a>
        </div>
      </div>
    </section>
  );
}

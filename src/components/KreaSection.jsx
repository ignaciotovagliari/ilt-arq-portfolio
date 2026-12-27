import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { asset } from '../utils/asset';

export function KreaSection() {
  return (
    <section
      id="krea3d"
      aria-label="krea3d.estudio"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-20"
    >
      <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--border)] px-5 sm:px-8 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <img
            src={asset('/krea3d-logo.png')}
            alt="krea3d.estudio"
            loading="lazy"
            className="w-12 h-12 rounded-xl object-cover block shrink-0 border border-[var(--border)]"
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
            href="https://krea3destudio.github.io/CATALOGO-KREA/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--fg)] text-[var(--bg)] font-medium text-[11px] tracking-[0.08em] uppercase hover:opacity-85 transition-opacity"
          >
            Catálogo
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.instagram.com/krea3d.estudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-transparent text-[var(--fg)] border border-[var(--border-strong)] font-medium text-[11px] tracking-[0.08em] uppercase hover:bg-[var(--surface-subtle)] transition-colors"
          >
            @krea3d.estudio
          </a>
        </div>
      </div>
    </section>
  );
}

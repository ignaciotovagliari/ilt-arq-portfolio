import React from 'react';
import { ArrowUp } from 'lucide-react';

export function InfoSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="info" className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-10">
      <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[var(--accent)]">
        <span className="font-medium text-[var(--fg)]">
          Ignacio Luca Tovagliari · ILT / ΛRQ.
        </span>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="mailto:ignaciotovagliari@gmail.com"
            className="text-[var(--accent)] hover:text-[var(--fg)] transition-colors"
          >
            ignaciotovagliari@gmail.com
          </a>
          <a
            href="https://www.instagram.com/ilt_arq/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:text-[var(--fg)] transition-colors"
          >
            @ILT_ARQ
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Volver arriba"
            className="w-8 h-8 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--fg)] hover:border-[var(--border-strong)] inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

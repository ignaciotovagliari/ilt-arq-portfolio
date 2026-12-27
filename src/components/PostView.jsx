import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { Lightbox } from './Lightbox';
import { asset } from '../utils/asset';

function RevealPlate({ src, alt, index, eager, onClick }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(eager);

  useEffect(() => {
    if (eager || revealed) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, revealed]);

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="group relative rounded-[20px] sm:rounded-[26px] overflow-hidden bg-[var(--surface)] border border-[var(--border)] shadow-[0_14px_40px_rgba(0,0,0,0.06)] cursor-pointer will-change-transform"
      style={{
        transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
        opacity: revealed ? 1 : 0,
        transition:
          'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms ease-out',
      }}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.01]"
      />
      <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A0A0D]/70 backdrop-blur-md text-white text-[10px] font-medium tracking-[0.14em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-white/15">
        <Maximize2 className="w-3 h-3" />
        Lámina {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  );
}

export function PostView({
  post,
  prevPost,
  nextPost,
  lightboxIndex,
  onOpenLightbox,
  onCloseLightbox,
  onChangeLightboxIndex,
  onBack,
  onSelectPost,
}) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [post?.slug]);

  if (!post) return null;

  const lightboxImages = post.images.map((url) => asset(url));
  const primarySection = Array.isArray(post.sections) ? post.sections[0] : post.section;

  return (
    <article key={post.slug} className="view-enter pt-[80px] sm:pt-[92px] pb-16 sm:pb-24">
      {/* Cabecera redondeada obsidiana */}
      <div className="w-full px-2.5 sm:px-5 mb-8 sm:mb-10">
        <header className="max-w-6xl mx-auto rounded-[26px] sm:rounded-[34px] obsidian-ambient text-white border border-white/10 px-5 sm:px-10 py-8 sm:py-12 shadow-[0_24px_70px_rgba(0,0,0,0.2)]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white border border-white/12 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {primarySection && (
                <span className="px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/12 text-[10px] font-medium tracking-[0.16em] uppercase text-white/80">
                  {primarySection}
                </span>
              )}
              <span className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-medium tracking-[0.14em] uppercase text-white/60 tabular-nums">
                {post.images.length} LÁMINAS
              </span>
              {post.instagramUrl && (
                <a
                  href={post.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0A0A0D] text-[10px] font-semibold tracking-[0.12em] uppercase hover:bg-white/90 transition-colors"
                >
                  Instagram
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          <h1 className="m-0 text-[clamp(1.65rem,4vw,3.2rem)] font-bold tracking-[-0.03em] leading-[1.08] text-white">
            {post.title}
          </h1>

          {post.isCollaboration && post.collaborators?.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-medium tracking-[0.12em] uppercase text-white/65">
              <span>En colaboración con</span>
              {post.collaborators.map((handle) => {
                const clean = handle.replace(/^@/, '');
                return (
                  <a
                    key={handle}
                    href={`https://www.instagram.com/${clean}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-full bg-white/[0.1] hover:bg-white/[0.2] text-white transition-colors"
                  >
                    {handle} ↗
                  </a>
                );
              })}
            </div>
          )}

          {post.caption && (
            <p className="mt-4 mb-0 max-w-2xl text-[13px] sm:text-[15px] font-light leading-[1.7] text-white/72">
              {post.caption}
            </p>
          )}
        </header>
      </div>

      {/* Secuencia completa de láminas en su proporción original sin recortar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="space-y-5 sm:space-y-6">
          {post.images.map((url, idx) => (
            <RevealPlate
              key={url}
              src={asset(url)}
              alt={`${post.title} — ${idx + 1}`}
              index={idx}
              eager={idx === 0}
              onClick={() => onOpenLightbox(idx)}
            />
          ))}
        </div>

        {/* Navegación Anterior / Siguiente */}
        <nav
          aria-label="Navegación entre obras"
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevPost ? (
            <button
              type="button"
              onClick={() => onSelectPost(prevPost)}
              className="group text-left p-5 rounded-3xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.18em] uppercase text-[var(--muted)] mb-1">
                  <ArrowLeft className="w-3 h-3" /> Obra anterior
                </span>
                <span className="block font-semibold text-[14px] text-[var(--fg)] truncate">
                  {prevPost.title}
                </span>
              </div>
            </button>
          ) : (
            <span />
          )}

          {nextPost && (
            <button
              type="button"
              onClick={() => onSelectPost(nextPost)}
              className="group text-right p-5 rounded-3xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-strong)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex items-center justify-end gap-4"
            >
              <div className="min-w-0">
                <span className="inline-flex items-center justify-end gap-1.5 text-[10px] font-medium tracking-[0.18em] uppercase text-[var(--muted)] mb-1">
                  Siguiente obra <ArrowRight className="w-3 h-3" />
                </span>
                <span className="block font-semibold text-[14px] text-[var(--fg)] truncate">
                  {nextPost.title}
                </span>
              </div>
            </button>
          )}
        </nav>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          title={post.title}
          currentIndex={lightboxIndex}
          onClose={onCloseLightbox}
          onChangeIndex={onChangeLightboxIndex}
        />
      )}
    </article>
  );
}

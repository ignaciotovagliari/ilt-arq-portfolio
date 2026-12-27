import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Lightbox } from './Lightbox';
import { asset } from '../utils/asset';

function RevealPlate({ src, alt, eager, onClick }) {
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
      className="rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border)] cursor-pointer will-change-transform"
      style={{
        transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
        opacity: revealed ? 1 : 0,
        transition:
          'transform 460ms cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms ease-out',
      }}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        className="w-full h-auto block"
      />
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

  return (
    <article key={post.slug} className="pt-[80px] sm:pt-[92px] pb-16 sm:pb-24">
      <div className="page-wrap mb-8 sm:mb-10">
        <header className="post-enter-header rounded-[24px] sm:rounded-[30px] bg-[#0E0E10] text-white border border-black/10 px-6 sm:px-10 py-7 sm:py-10 shadow-[0_22px_60px_rgba(14,14,16,0.16)]">
          <div className="flex items-center justify-between gap-3 mb-6">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium tracking-[0.1em] uppercase transition-colors cursor-pointer border-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver
            </button>

            {post.instagramUrl && (
              <a
                href={post.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.1em] uppercase text-white/70 hover:text-white transition-colors"
              >
                Instagram
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <h1 className="m-0 text-[clamp(1.5rem,3.4vw,2.6rem)] font-semibold tracking-[-0.025em] leading-[1.1] text-white">
            {post.title}
          </h1>

          {post.isCollaboration && post.collaborators?.length > 0 && (
            <p className="mt-2.5 mb-0 text-[12px] text-white/60">
              Con{' '}
              {post.collaborators.map((handle, i) => {
                const clean = handle.replace(/^@/, '');
                return (
                  <React.Fragment key={handle}>
                    {i > 0 && ', '}
                    <a
                      href={`https://www.instagram.com/${clean}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 hover:text-white underline underline-offset-4"
                    >
                      {handle}
                    </a>
                  </React.Fragment>
                );
              })}
            </p>
          )}

          {post.caption && (
            <p className="mt-3 mb-0 max-w-2xl text-[13px] sm:text-[14px] font-light leading-[1.7] text-white/70">
              {post.caption}
            </p>
          )}
        </header>
      </div>

      {/* Todas las láminas en proporción original con entrada fluida */}
      <div className="post-enter-body page-wrap">
        <div className="max-w-5xl mx-auto space-y-5 sm:space-y-6">
          {post.images.map((url, idx) => (
            <RevealPlate
              key={url}
              src={asset(url)}
              alt={`${post.title} — ${idx + 1}`}
              eager={idx === 0}
              onClick={() => onOpenLightbox(idx)}
            />
          ))}
        </div>

        {/* Navegación Anterior / Siguiente */}
        <nav
          aria-label="Navegación entre obras"
          className="max-w-5xl mx-auto mt-10 pt-6 border-t border-[var(--border)] flex items-center justify-between gap-4"
        >
          {prevPost ? (
            <button
              type="button"
              onClick={() => onSelectPost(prevPost)}
              className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--fg)] hover:opacity-65 bg-transparent border-0 p-0 cursor-pointer transition-opacity"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="truncate max-w-[160px] sm:max-w-xs">{prevPost.title}</span>
            </button>
          ) : (
            <span />
          )}

          {nextPost && (
            <button
              type="button"
              onClick={() => onSelectPost(nextPost)}
              className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--fg)] hover:opacity-65 bg-transparent border-0 p-0 cursor-pointer transition-opacity"
            >
              <span className="truncate max-w-[160px] sm:max-w-xs">{nextPost.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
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

import React, { useEffect, useRef, useState } from 'react';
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
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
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
      className="cursor-pointer will-change-transform"
      style={{
        clipPath: revealed ? 'inset(0 0 0 0)' : 'inset(0 0 12% 0)',
        transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 12px, 0)',
        opacity: revealed ? 1 : 0,
        transition:
          'clip-path 480ms cubic-bezier(0.16, 1, 0.3, 1), transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 360ms ease-out',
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

export function PostView({ post, prevPost, nextPost, onClose, onSelectPost }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [post?.slug]);

  if (!post) return null;

  const lightboxImages = post.images.map((url) => asset(url));

  return (
    <article key={post.slug} className="arch-cut-enter bg-[var(--bg)]">
      {/* Cabecera superior en bloque sólido contrastado */}
      <header className="w-full bg-[var(--fg)] text-[var(--bg)] px-4 md:px-8 py-6">
        <div className="max-w-5xl mx-auto">
          <button
            type="button"
            onClick={onClose}
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[var(--muted)] hover:text-[var(--bg)] bg-transparent border-0 p-0 cursor-pointer"
          >
            ← VOLVER
          </button>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h1 className="font-medium text-[14px] tracking-[0.16em] uppercase text-[var(--bg)] m-0">
              {post.title}
              {post.isCollaboration && post.collaborators?.length > 0 && (
                <span className="text-[var(--muted)] font-normal">
                  {' '}
                  / CON{' '}
                  {post.collaborators.map((handle, i) => {
                    const clean = handle.replace(/^@/, '');
                    return (
                      <React.Fragment key={handle}>
                        {i > 0 && ', '}
                        <a
                          href={`https://www.instagram.com/${clean}/`}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-[var(--bg)]"
                        >
                          {handle}
                        </a>
                      </React.Fragment>
                    );
                  })}
                </span>
              )}
            </h1>

            {post.instagramUrl && (
              <a
                href={post.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="font-normal text-[10px] tracking-[0.16em] uppercase text-[var(--muted)] hover:text-[var(--bg)] shrink-0"
              >
                INSTAGRAM ↗
              </a>
            )}
          </div>

          {post.caption && (
            <p className="mt-2.5 max-w-2xl font-light text-[12px] leading-[1.7] text-[var(--bg)]/80 m-0">
              {post.caption}
            </p>
          )}
        </div>
      </header>

      {/* Cuerpo de imágenes con revelado suave tipo máscara al scrollear */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-6">
        <div className="space-y-4">
          {post.images.map((url, idx) => (
            <RevealPlate
              key={url}
              src={asset(url)}
              alt={`${post.title} — ${idx + 1}`}
              eager={idx === 0}
              onClick={() => setLightboxIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Pie de página compacto con línea 1px */}
      <nav
        aria-label="Navegación entre publicaciones"
        className="border-t border-[var(--rule)] py-4 px-4 md:px-8 bg-[var(--bg)]"
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          {prevPost ? (
            <button
              type="button"
              onClick={() => onSelectPost(prevPost)}
              className="font-normal text-[10px] tracking-[0.18em] uppercase text-[var(--fg)] px-2 py-0.5 bg-transparent border-0 cursor-pointer hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150"
            >
              ← ANTERIOR
            </button>
          ) : (
            <span />
          )}

          {nextPost && (
            <button
              type="button"
              onClick={() => onSelectPost(nextPost)}
              className="font-normal text-[10px] tracking-[0.18em] uppercase text-[var(--fg)] px-2 py-0.5 bg-transparent border-0 cursor-pointer hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-150"
            >
              SIGUIENTE →
            </button>
          )}
        </div>
      </nav>

      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          title={post.title}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </article>
  );
}

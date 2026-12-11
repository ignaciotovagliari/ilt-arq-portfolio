import React, { useEffect, useState } from 'react';
import { Lightbox } from './Lightbox';
import { asset } from '../utils/asset';

export function PostView({ post, prevPost, nextPost, onClose, onSelectPost }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [post?.slug]);

  if (!post) return null;

  const lightboxImages = post.images.map((url) => asset(url));

  return (
    <article className="bg-white">
      {/* Cabecera superior en negro sólido (#0E0E10) */}
      <header className="w-full bg-[#0E0E10] text-white px-4 md:px-8 py-6">
        <div className="max-w-5xl mx-auto">
          <button
            type="button"
            onClick={onClose}
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#7A7A80] hover:text-white bg-transparent border-0 p-0 cursor-pointer"
          >
            ← VOLVER
          </button>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h1 className="font-medium text-[14px] tracking-[0.16em] uppercase text-white m-0">
              {post.title}
              {post.isCollaboration && post.collaborators?.length > 0 && (
                <span className="text-[#7A7A80] font-normal">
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
                          className="hover:text-white"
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
                className="font-normal text-[10px] tracking-[0.16em] uppercase text-[#7A7A80] hover:text-white shrink-0"
              >
                INSTAGRAM ↗
              </a>
            )}
          </div>

          {post.caption && (
            <p className="mt-2.5 max-w-2xl font-light text-[12px] leading-[1.7] text-white/80 m-0">
              {post.caption}
            </p>
          )}
        </div>
      </header>

      {/* Cuerpo de imágenes sobre blanco puro (#FFFFFF) */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-6">
        <div className="space-y-4">
          {post.images.map((url, idx) => (
            <div
              key={url}
              role="button"
              tabIndex={0}
              onClick={() => setLightboxIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              className="cursor-pointer"
            >
              <img
                src={asset(url)}
                alt={`${post.title} — ${idx + 1}`}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="w-full h-auto block"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Pie de página compacto con línea 1px */}
      <nav
        aria-label="Navegación entre publicaciones"
        className="border-t border-[#1A1A1E] py-4 px-4 md:px-8 bg-white"
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          {prevPost ? (
            <button
              type="button"
              onClick={() => onSelectPost(prevPost)}
              className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#0E0E10] px-2 py-0.5 bg-transparent border-0 cursor-pointer hover:bg-[#0E0E10] hover:text-white transition-colors duration-150"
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
              className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#0E0E10] px-2 py-0.5 bg-transparent border-0 cursor-pointer hover:bg-[#0E0E10] hover:text-white transition-colors duration-150"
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

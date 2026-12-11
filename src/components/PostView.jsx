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
    <article className="pt-10 pb-28 sm:pt-14 sm:pb-36">
      <div className="max-w-4xl mx-auto px-6">
        <header className="mb-16 sm:mb-20">
          <button
            type="button"
            onClick={onClose}
            className="font-normal text-[11px] tracking-[0.18em] uppercase text-[#8E8E93] hover:text-[#1A1A1E] bg-transparent border-0 p-0 cursor-pointer"
          >
            ← VOLVER
          </button>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <h1 className="font-medium text-[14px] tracking-[0.16em] uppercase text-[#1A1A1E] m-0">
              {post.title}
              {post.isCollaboration && post.collaborators?.length > 0 && (
                <span className="text-[#8E8E93] font-normal">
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
                          className="hover:text-[#1A1A1E]"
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
                className="font-normal text-[11px] tracking-[0.16em] uppercase text-[#8E8E93] hover:text-[#1A1A1E] shrink-0"
              >
                INSTAGRAM ↗
              </a>
            )}
          </div>

          {post.caption && (
            <p className="mt-6 max-w-[60ch] font-light text-[13px] leading-[1.85] text-[#1A1A1E]/80 m-0">
              {post.caption}
            </p>
          )}
        </header>

        {/* Columna única centrada con todas las slides respetando proporción original */}
        <div className="space-y-16">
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

        {/* Navegación final */}
        <nav
          aria-label="Navegación entre publicaciones"
          className="mt-24 flex items-center justify-between gap-6"
        >
          {prevPost ? (
            <button
              type="button"
              onClick={() => onSelectPost(prevPost)}
              className="font-normal text-[11px] tracking-[0.18em] uppercase text-[#8E8E93] hover:text-[#1A1A1E] bg-transparent border-0 p-0 cursor-pointer"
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
              className="font-normal text-[11px] tracking-[0.18em] uppercase text-[#8E8E93] hover:text-[#1A1A1E] bg-transparent border-0 p-0 cursor-pointer"
            >
              SIGUIENTE →
            </button>
          )}
        </nav>
      </div>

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

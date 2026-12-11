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
    <article className="pt-6 pb-12">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <header className="mb-6">
          <button
            type="button"
            onClick={onClose}
            className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#6E6E75] hover:text-white bg-transparent border-0 p-0 cursor-pointer"
          >
            ← VOLVER
          </button>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h1 className="font-medium text-[13px] tracking-[0.15em] uppercase text-white m-0">
              {post.title}
              {post.isCollaboration && post.collaborators?.length > 0 && (
                <span className="text-[#6E6E75] font-normal">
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
                className="font-normal text-[10px] tracking-[0.16em] uppercase text-[#6E6E75] hover:text-white shrink-0"
              >
                INSTAGRAM ↗
              </a>
            )}
          </div>

          {post.caption && (
            <p className="mt-2.5 max-w-2xl font-light text-[12px] leading-[1.7] text-[#A0A0A6] m-0">
              {post.caption}
            </p>
          )}
        </header>

        {/* Todas las slides apiladas con separación mínima */}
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

        {/* Navegación inferior compacta */}
        <nav
          aria-label="Navegación entre publicaciones"
          className="mt-10 flex items-center justify-between gap-4"
        >
          {prevPost ? (
            <button
              type="button"
              onClick={() => onSelectPost(prevPost)}
              className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#6E6E75] hover:text-white bg-transparent border-0 p-0 cursor-pointer"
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
              className="font-normal text-[10px] tracking-[0.18em] uppercase text-[#6E6E75] hover:text-white bg-transparent border-0 p-0 cursor-pointer"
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

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { Lightbox } from './Lightbox';
import { asset } from '../utils/asset';

export function PostView({ post, prevPost, nextPost, onClose, onSelectPost }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [post?.slug]);

  if (!post) return null;

  const lightboxItems = post.images.map((url, idx) => ({
    url: asset(url),
    caption: `${post.title} — ${idx + 1} / ${post.images.length}`,
    type: `${idx + 1} / ${post.images.length}`,
  }));

  return (
    <article className="py-10 sm:py-14">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Retorno simple */}
        <div className="pb-6 mb-8 border-b border-[#CCCCCC]">
          <button
            type="button"
            onClick={onClose}
            className="tech-label inline-flex items-center gap-2 border border-[#1A1A1E] bg-[#F7F7F7] text-[#1A1A1E] px-4 py-2 hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft size={14} /> Volver a Trabajos
          </button>
        </div>

        {/* Lienzo limpio #F7F7F7 con borde 1px #CCCCCC */}
        <div className="bg-[#F7F7F7] border border-[#CCCCCC] p-6 sm:p-10 lg:p-12">
          {/* Encabezado minimalista */}
          <header className="pb-8 mb-10 border-b border-[#CCCCCC] flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[68ch]">
              <h1 className="font-bold text-2xl sm:text-4xl tracking-[-0.02em] leading-[1.12] text-[#1A1A1E] m-0">
                {post.title}
              </h1>

              {post.isCollaboration && post.collaborators?.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="tech-label text-[#66666A]">CON</span>
                  {post.collaborators.map((handle) => {
                    const cleanHandle = handle.replace(/^@/, '');
                    return (
                      <a
                        key={handle}
                        href={`https://www.instagram.com/${cleanHandle}/`}
                        target="_blank"
                        rel="noreferrer"
                        className="tech-label text-[#1A1A1E] border-b border-[#1A1A1E] hover:opacity-70 transition-opacity"
                      >
                        {handle}
                      </a>
                    );
                  })}
                </div>
              )}

              {post.caption && (
                <p className="mt-4 font-normal text-[14.5px] leading-[1.75] text-[#66666A] m-0">
                  {post.caption}
                </p>
              )}
            </div>

            {post.instagramUrl && (
              <a
                href={post.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="tech-label shrink-0 inline-flex items-center gap-2 border border-[#1A1A1E] bg-white text-[#1A1A1E] px-4 py-2.5 hover:bg-[#1A1A1E] hover:text-white transition-colors duration-150"
              >
                Ver en Instagram <ArrowUpRight size={14} />
              </a>
            )}
          </header>

          {/* Muestra completa de TODAS las imágenes de la publicación */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {post.images.map((url, idx) => (
              <figure
                key={url}
                className={`m-0 bg-white border border-[#CCCCCC] p-2.5 sm:p-3 ${
                  idx === 0 || post.images.length === 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightboxIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(idx);
                    }
                  }}
                  className="relative overflow-hidden bg-white cursor-zoom-in group flex justify-center"
                >
                  <img
                    src={asset(url)}
                    alt={`${post.title} — imagen ${idx + 1} de ${post.images.length}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className="w-full max-h-[82vh] object-contain block"
                  />
                  <span className="tech-label absolute bottom-3 right-3 bg-[#1A1A1E] text-white px-2.5 py-1.5 inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <Maximize2 size={12} /> {idx + 1} / {post.images.length}
                  </span>
                </div>
              </figure>
            ))}
          </div>
        </div>

        {/* Navegación inferior simple */}
        <nav
          aria-label="Navegación entre publicaciones"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevPost && (
            <button
              type="button"
              onClick={() => onSelectPost(prevPost)}
              className="bg-[#F7F7F7] border border-[#CCCCCC] p-5 text-left cursor-pointer hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E] transition-colors duration-150 group"
            >
              <span className="tech-label text-[#66666A] group-hover:text-white/75 inline-flex items-center gap-1.5">
                <ArrowLeft size={13} /> Anterior
              </span>
              <div className="font-medium text-sm mt-1.5">{prevPost.title}</div>
            </button>
          )}

          {nextPost && (
            <button
              type="button"
              onClick={() => onSelectPost(nextPost)}
              className="bg-[#F7F7F7] border border-[#CCCCCC] p-5 text-left sm:text-right cursor-pointer hover:bg-[#1A1A1E] hover:text-white hover:border-[#1A1A1E] transition-colors duration-150 group"
            >
              <span className="tech-label text-[#66666A] group-hover:text-white/75 inline-flex items-center gap-1.5">
                Siguiente <ArrowRight size={13} />
              </span>
              <div className="font-medium text-sm mt-1.5">{nextPost.title}</div>
            </button>
          )}
        </nav>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={lightboxItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </article>
  );
}

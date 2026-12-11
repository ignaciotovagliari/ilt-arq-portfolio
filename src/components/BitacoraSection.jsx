import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function BitacoraSection({ posts }) {
  return (
    <section id="bitacora" className="py-16 sm:py-20 border-b border-[#D8D8DC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#222228] mb-10">
          <div>
            <span className="tech-label text-[#6E6E77]">
              02 / Bitácora IG · {String(posts.length).padStart(2, '0')} Publicaciones
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#222228] mt-2 m-0">
              Bitácora @ilt_arq
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p className="font-normal text-[13.5px] text-[#6E6E77] max-w-[44ch] sm:text-right m-0">
              Procesos, renders y notas editoriales de las series <em>Arquitectura Histórica</em> y{' '}
              <em>Arquitectos</em> en formato de feed estático rápido.
            </p>
            <a
              href="https://www.instagram.com/ilt_arq/"
              target="_blank"
              rel="noreferrer"
              className="tech-label inline-flex items-center gap-1.5 bg-[#222228] text-white border border-[#222228] px-4 py-2 hover:bg-white hover:text-[#222228] transition-colors duration-150"
            >
              Seguir @ilt_arq <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Feed estilo Instagram desde src/data/instagram.json */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="sheet-surface flex flex-col group hover:border-[#222228] transition-colors duration-150"
            >
              <div className="px-4 py-2.5 border-b border-[#D8D8DC] flex items-center justify-between gap-2">
                <span className="tech-label text-[#222228]">{post.series}</span>
                <span className="tech-label text-[#6E6E77]">{post.date}</span>
              </div>

              <div className="aspect-square overflow-hidden bg-[#F4F4F6] border-b border-[#D8D8DC]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-4 flex flex-col justify-between flex-1 gap-3">
                <div>
                  <h3 className="font-semibold text-[14.5px] text-[#222228] m-0 leading-snug">
                    {post.title}
                  </h3>
                  <p className="font-normal text-xs text-[#6E6E77] leading-relaxed mt-1.5 m-0">
                    {post.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D8D8DC] flex items-center justify-between">
                  <span className="tech-label text-[#6E6E77]">{post.id}</span>
                  <span className="tech-label text-[#222228] inline-flex items-center gap-1 group-hover:underline">
                    Abrir en IG <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/*
          ======================================================================
          ESPACIO RESERVADO PARA WIDGET EMBEBIDO DE INSTAGRAM (OPCIONAL)
          Si más adelante querés reemplazar el JSON estático por un feed en vivo
          (por ejemplo Behold.so, Elfsight o SnapWidget), pegá el script/embed acá:

          <div className="mt-10 sheet-surface p-6">
            <behold-widget feed-id="TU_FEED_ID"></behold-widget>
          </div>
          ======================================================================
        */}
      </div>
    </section>
  );
}

import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function BitacoraSection({ posts: staticPosts }) {
  const [posts, setPosts] = useState(staticPosts);

  // Soporte opcional para feed JSON en vivo de Behold.so:
  // definí VITE_BEHOLD_FEED_URL=https://feeds.behold.so/TU_ID en .env para sincronizar en vivo.
  useEffect(() => {
    const beholdUrl = import.meta.env.VITE_BEHOLD_FEED_URL;
    if (!beholdUrl) return;
    let active = true;
    fetch(beholdUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.posts || data)) return;
        const raw = Array.isArray(data) ? data : data.posts;
        const mapped = raw.slice(0, 12).map((item, idx) => ({
          id: `IG-${String(idx + 1).padStart(2, '0')}`,
          series: '@ILT_ARQ · EN VIVO',
          title: (item.caption || 'Publicación @ILT_ARQ').split('\n')[0].slice(0, 56),
          date: item.timestamp ? new Date(item.timestamp).toLocaleDateString('es-AR') : '',
          image: item.mediaUrl || item.thumbnailUrl,
          caption: item.caption || '',
          url: item.permalink || 'https://www.instagram.com/ilt_arq/',
        }));
        if (mapped.length > 0) setPosts(mapped);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="bitacora" className="py-16 sm:py-20 border-b border-[#D8D8DC]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-white border border-[#D8D8DC] border-b-[#222228] p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="tech-label text-[#6E6E77]">
              02 / Bitácora IG · {String(posts.length).padStart(2, '0')} Publicaciones Reales
            </span>
            <h2 className="font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#222228] mt-2 m-0">
              Bitácora @ILT_ARQ
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p className="font-normal text-[13.5px] text-[#6E6E77] max-w-[44ch] sm:text-right m-0">
              Publicaciones reales de proyectos, renders y las series{' '}
              <em>Arquitectura Histórica</em> y <em>Arquitectos</em> alojadas localmente en{' '}
              <code>public/ig-posts/</code>.
            </p>
            <a
              href="https://www.instagram.com/ilt_arq/"
              target="_blank"
              rel="noreferrer"
              className="tech-label inline-flex items-center gap-1.5 bg-[#222228] text-white border border-[#222228] px-4 py-2 hover:bg-white hover:text-[#222228] transition-colors duration-150"
            >
              Ver perfil @ILT_ARQ <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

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
                <div className="flex items-center gap-2 min-w-0">
                  <span className="tech-label text-[#222228] truncate">{post.series}</span>
                  {post.isCollaboration && (
                    <span className="tech-label bg-[#222228] text-white px-1.5 py-0.5 shrink-0">
                      COLAB
                    </span>
                  )}
                </div>
                <span className="tech-label text-[#6E6E77] shrink-0">{post.date}</span>
              </div>

              <div className="aspect-square overflow-hidden bg-white border-b border-[#D8D8DC]">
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
                    Abrir post <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

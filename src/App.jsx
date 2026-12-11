import React, { useMemo, useState } from 'react';
import postsData from './data/posts.json';
import { HeroCover } from './components/HeroCover';
import { Header } from './components/Header';
import { GallerySection } from './components/GallerySection';
import { PostView } from './components/PostView';
import { InfoSection } from './components/InfoSection';

export default function App() {
  const [activeSlug, setActiveSlug] = useState(null);

  const activeIndex = useMemo(
    () => postsData.findIndex((p) => p.slug === activeSlug),
    [activeSlug]
  );

  const activePost = activeIndex >= 0 ? postsData[activeIndex] : null;
  const prevPost =
    activeIndex >= 0 ? postsData[(activeIndex - 1 + postsData.length) % postsData.length] : null;
  const nextPost = activeIndex >= 0 ? postsData[(activeIndex + 1) % postsData.length] : null;

  return (
    <div className="min-h-screen flex flex-col">
      {!activePost && <HeroCover />}

      <Header activePost={Boolean(activePost)} onClosePost={() => setActiveSlug(null)} />

      <main className="flex-1">
        {activePost ? (
          <PostView
            post={activePost}
            prevPost={prevPost}
            nextPost={nextPost}
            onClose={() => setActiveSlug(null)}
            onSelectPost={(post) => setActiveSlug(post.slug)}
          />
        ) : (
          <>
            <GallerySection posts={postsData} onSelectPost={(post) => setActiveSlug(post.slug)} />
            <InfoSection />
          </>
        )}
      </main>

      <footer className="bg-[#F7F7F7] border-t border-[#CCCCCC] py-6">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="brand-signature text-[11px] text-[#1A1A1E]">
            ILT / ARQ. — Ignacio Luca Tovagliari.
          </span>
          <span className="tech-label text-[#66666A]">Buenos Aires · Argentina</span>
        </div>
      </footer>
    </div>
  );
}

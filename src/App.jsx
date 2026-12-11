import React, { useMemo, useState } from 'react';
import postsData from './data/posts.json';
import { HeroCover } from './components/HeroCover';
import { Header } from './components/Header';
import { GallerySection } from './components/GallerySection';
import { PostView } from './components/PostView';
import { InfoSection } from './components/InfoSection';
import { CadCursor } from './components/CadCursor';

export default function App() {
  const [activeFilter, setActiveFilter] = useState('TODO');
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
    <div className="min-h-screen flex flex-col bg-white text-[#0E0E10]">
      <CadCursor />
      {!activePost && <HeroCover />}

      <Header
        activeFilter={activeFilter}
        onChangeFilter={setActiveFilter}
        activePost={Boolean(activePost)}
        onClosePost={() => setActiveSlug(null)}
      />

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
            <GallerySection
              posts={postsData}
              activeFilter={activeFilter}
              onSelectPost={(post) => setActiveSlug(post.slug)}
            />
            <InfoSection />
          </>
        )}
      </main>
    </div>
  );
}

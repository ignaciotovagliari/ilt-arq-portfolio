import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  const [inverted, setInverted] = useState(false);
  const [curtainKey, setCurtainKey] = useState(0);
  const [curtainColor, setCurtainColor] = useState('#0E0E10');
  const timersRef = useRef([]);

  useEffect(() => {
    document.documentElement.dataset.polarity = inverted ? 'inverted' : 'normal';
  }, [inverted]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const handleTogglePolarity = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];

    const nextInverted = !inverted;
    setCurtainColor(nextInverted ? '#0E0E10' : '#FFFFFF');
    setCurtainKey((k) => k + 1);

    const t1 = setTimeout(() => {
      setInverted(nextInverted);
    }, 180);

    const t2 = setTimeout(() => {
      setCurtainKey(0);
    }, 420);

    timersRef.current.push(t1, t2);
  };

  const activeIndex = useMemo(
    () => postsData.findIndex((p) => p.slug === activeSlug),
    [activeSlug]
  );

  const activePost = activeIndex >= 0 ? postsData[activeIndex] : null;
  const prevPost =
    activeIndex >= 0 ? postsData[(activeIndex - 1 + postsData.length) % postsData.length] : null;
  const nextPost = activeIndex >= 0 ? postsData[(activeIndex + 1) % postsData.length] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      <CadCursor />

      {/* Cortina de barrido rápido (clip-path 400ms) al cambiar polaridad */}
      {curtainKey > 0 && (
        <div
          key={curtainKey}
          aria-hidden="true"
          className="polarity-curtain fixed inset-0 z-[90] pointer-events-none"
          style={{ backgroundColor: curtainColor }}
        />
      )}

      {!activePost && <HeroCover />}

      <Header
        activeFilter={activeFilter}
        onChangeFilter={setActiveFilter}
        activePost={Boolean(activePost)}
        onClosePost={() => setActiveSlug(null)}
        inverted={inverted}
        onTogglePolarity={handleTogglePolarity}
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

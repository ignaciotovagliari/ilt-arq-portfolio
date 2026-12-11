import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import postsData from './data/posts.json';
import { HeroCover } from './components/HeroCover';
import { Header } from './components/Header';
import { GallerySection } from './components/GallerySection';
import { PostView } from './components/PostView';
import { InfoSection } from './components/InfoSection';
import { CadCursor } from './components/CadCursor';

function parseHashRoute(hash) {
  const clean = (hash || '').replace(/^#/, '');

  const lightboxMatch = clean.match(/^\/proyecto\/([^/]+)\/imagen\/(\d+)$/);
  if (lightboxMatch) {
    const slug = decodeURIComponent(lightboxMatch[1]);
    const post = postsData.find((p) => p.slug === slug);
    if (post) {
      const idx = Math.max(0, Math.min(post.images.length - 1, Number(lightboxMatch[2]) - 1));
      return { view: 'lightbox', slug, lightboxIndex: idx };
    }
  }

  const projectMatch = clean.match(/^\/proyecto\/([^/]+)$/);
  if (projectMatch) {
    const slug = decodeURIComponent(projectMatch[1]);
    const post = postsData.find((p) => p.slug === slug);
    if (post) {
      return { view: 'project', slug, lightboxIndex: null };
    }
  }

  if (clean === '/info' || clean === 'info') {
    return { view: 'info', slug: null, lightboxIndex: null };
  }

  return { view: 'home', slug: null, lightboxIndex: null };
}

export default function App() {
  const initialRoute = useMemo(() => parseHashRoute(window.location.hash), []);

  const [activeFilter, setActiveFilter] = useState('TODO');
  const [activeSlug, setActiveSlug] = useState(initialRoute.slug);
  const [lightboxIndex, setLightboxIndex] = useState(initialRoute.lightboxIndex);
  const [inverted, setInverted] = useState(false);
  const [curtainKey, setCurtainKey] = useState(0);
  const [curtainColor, setCurtainColor] = useState('#0E0E10');

  const timersRef = useRef([]);
  const savedGridScrollYRef = useRef(0);
  const historyDepthRef = useRef(0);

  useEffect(() => {
    document.documentElement.dataset.polarity = inverted ? 'inverted' : 'normal';
  }, [inverted]);

  // Al cargar directamente en #/info, desplazarse a #info
  useEffect(() => {
    if (initialRoute.view === 'info') {
      requestAnimationFrame(() => {
        const el = document.getElementById('info');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [initialRoute.view]);

  // Sincronización con el botón Atrás / Adelante real del navegador y celular (popstate)
  useEffect(() => {
    const handlePopState = (e) => {
      const route = parseHashRoute(window.location.hash);
      const state = e.state || {};

      setActiveSlug(route.slug);
      setLightboxIndex(route.lightboxIndex);

      if (route.view === 'info') {
        requestAnimationFrame(() => {
          const el = document.getElementById('info');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      } else if (route.view === 'home') {
        const targetY =
          typeof state.scrollY === 'number' ? state.scrollY : savedGridScrollYRef.current;
        requestAnimationFrame(() => {
          window.scrollTo({ top: targetY, behavior: 'instant' });
        });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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

  // Abrir proyecto desde la grilla o navegar a otro proyecto
  const handleSelectPost = useCallback(
    (post) => {
      if (!activeSlug) {
        // Guardar la posición actual de scroll en la entrada actual del historial antes de navegar
        savedGridScrollYRef.current = window.scrollY;
        window.history.replaceState(
          { ...(window.history.state || {}), view: 'home', scrollY: window.scrollY },
          '',
          window.location.hash || '#/'
        );
      }

      historyDepthRef.current += 1;
      window.history.pushState(
        { view: 'project', slug: post.slug, fromApp: true },
        '',
        `#/proyecto/${encodeURIComponent(post.slug)}`
      );
      setActiveSlug(post.slug);
      setLightboxIndex(null);
    },
    [activeSlug]
  );

  // Botón visual ← VOLVER: usa history.back() o vuelve a la grilla si entró por link directo
  const handleBackFromPost = useCallback(() => {
    if (window.history.state?.fromApp || historyDepthRef.current > 0) {
      historyDepthRef.current = Math.max(0, historyDepthRef.current - 1);
      window.history.back();
      return;
    }

    window.history.replaceState({ view: 'home', scrollY: 0 }, '', '#/');
    setActiveSlug(null);
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('proyectos');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  }, []);

  // Lightbox sincronizado con History API (Atrás cierra solo el Lightbox)
  const handleOpenLightbox = useCallback(
    (idx) => {
      if (!activeSlug) return;
      historyDepthRef.current += 1;
      window.history.pushState(
        { view: 'lightbox', slug: activeSlug, index: idx, fromApp: true },
        '',
        `#/proyecto/${encodeURIComponent(activeSlug)}/imagen/${idx + 1}`
      );
      setLightboxIndex(idx);
    },
    [activeSlug]
  );

  const handleChangeLightboxIndex = useCallback(
    (idx) => {
      if (!activeSlug) return;
      window.history.replaceState(
        { ...(window.history.state || {}), view: 'lightbox', slug: activeSlug, index: idx },
        '',
        `#/proyecto/${encodeURIComponent(activeSlug)}/imagen/${idx + 1}`
      );
      setLightboxIndex(idx);
    },
    [activeSlug]
  );

  const handleCloseLightbox = useCallback(() => {
    if (window.history.state?.view === 'lightbox') {
      historyDepthRef.current = Math.max(0, historyDepthRef.current - 1);
      window.history.back();
      return;
    }

    setLightboxIndex(null);
    if (activeSlug) {
      window.history.replaceState(
        { view: 'project', slug: activeSlug, fromApp: true },
        '',
        `#/proyecto/${encodeURIComponent(activeSlug)}`
      );
    }
  }, [activeSlug]);

  // Navegar a INFO registrando estado en el historial para que Atrás vuelva a la vista anterior
  const handleNavigateInfo = useCallback(() => {
    if (!activeSlug) {
      savedGridScrollYRef.current = window.scrollY;
      window.history.replaceState(
        { ...(window.history.state || {}), view: 'home', scrollY: window.scrollY },
        '',
        window.location.hash || '#/'
      );
    }

    historyDepthRef.current += 1;
    window.history.pushState({ view: 'info', fromApp: true }, '', '#/info');
    setActiveSlug(null);
    setLightboxIndex(null);

    setTimeout(() => {
      const el = document.getElementById('info');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }, [activeSlug]);

  // Volver al inicio / grilla desde el Header
  const handleNavigateHome = useCallback(
    ({ scrollToTop = false, scrollToProjects = false } = {}) => {
      if (activeSlug || window.location.hash === '#/info') {
        historyDepthRef.current += 1;
        window.history.pushState({ view: 'home', scrollY: 0, fromApp: true }, '', '#/');
      }
      setActiveSlug(null);
      setLightboxIndex(null);

      requestAnimationFrame(() => {
        if (scrollToTop) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (scrollToProjects) {
          const el = document.getElementById('proyectos');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },
    [activeSlug]
  );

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
        onNavigateHome={handleNavigateHome}
        onNavigateInfo={handleNavigateInfo}
        inverted={inverted}
        onTogglePolarity={handleTogglePolarity}
      />

      <main className="flex-1">
        {activePost ? (
          <PostView
            post={activePost}
            prevPost={prevPost}
            nextPost={nextPost}
            lightboxIndex={lightboxIndex}
            onOpenLightbox={handleOpenLightbox}
            onCloseLightbox={handleCloseLightbox}
            onChangeLightboxIndex={handleChangeLightboxIndex}
            onBack={handleBackFromPost}
            onSelectPost={handleSelectPost}
          />
        ) : (
          <>
            <GallerySection
              posts={postsData}
              activeFilter={activeFilter}
              onSelectPost={handleSelectPost}
            />
            <InfoSection />
          </>
        )}
      </main>
    </div>
  );
}

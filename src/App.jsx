import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import postsData from './data/posts.json';
import { HeroCover } from './components/HeroCover';
import { Header } from './components/Header';
import { GallerySection } from './components/GallerySection';
import { BitacoraSection } from './components/BitacoraSection';
import { StoryViewer } from './components/StoryViewer';
import { KreaSection } from './components/KreaSection';
import { PostView } from './components/PostView';
import { InfoSection } from './components/InfoSection';
import { InfoView } from './components/InfoView';
import { CadCursor } from './components/CadCursor';
import { loadBitacoraHighlights } from './services/driveBitacora';

const SECTION_TO_SLUG = {
  TODO: '',
  PROYECTOS: 'proyectos',
  CONCURSOS: 'concursos',
  'EXPLORACIONES MORFOLÓGICAS': 'exploraciones-morfologicas',
  RENDERS: 'renders',
};

const SLUG_TO_SECTION = {
  proyectos: 'PROYECTOS',
  concursos: 'CONCURSOS',
  'exploraciones-morfologicas': 'EXPLORACIONES MORFOLÓGICAS',
  renders: 'RENDERS',
};

function sectionToHash(section) {
  const slug = SECTION_TO_SLUG[section];
  return slug ? `#/apartado/${slug}` : '#/';
}

function parseHashRoute(hash) {
  const clean = (hash || '').replace(/^#/, '');

  const storyMatch = clean.match(/^\/bitacora\/([^/]+)$/);
  if (storyMatch) {
    return {
      view: 'story',
      section: 'TODO',
      slug: null,
      lightboxIndex: null,
      storySlug: decodeURIComponent(storyMatch[1]),
      showInfo: false,
    };
  }

  const lightboxMatch = clean.match(/^\/lightbox\/([^/]+)\/(\d+)$/);
  if (lightboxMatch) {
    const slug = decodeURIComponent(lightboxMatch[1]);
    const post = postsData.find((p) => p.slug === slug);
    if (post) {
      const idx = Math.max(0, Math.min(post.images.length - 1, Number(lightboxMatch[2]) - 1));
      return {
        view: 'lightbox',
        section: 'TODO',
        slug,
        lightboxIndex: idx,
        storySlug: null,
        showInfo: false,
      };
    }
  }

  const projectMatch = clean.match(/^\/proyecto\/([^/]+)$/);
  if (projectMatch) {
    const slug = decodeURIComponent(projectMatch[1]);
    const post = postsData.find((p) => p.slug === slug);
    if (post) {
      return {
        view: 'project',
        section: 'TODO',
        slug,
        lightboxIndex: null,
        storySlug: null,
        showInfo: false,
      };
    }
  }

  const sectionMatch = clean.match(/^\/apartado\/([^/]+)$/);
  if (sectionMatch) {
    const secSlug = decodeURIComponent(sectionMatch[1]);
    const section = SLUG_TO_SECTION[secSlug] || 'TODO';
    return {
      view: 'grid',
      section,
      slug: null,
      lightboxIndex: null,
      storySlug: null,
      showInfo: false,
    };
  }

  if (clean === '/info' || clean === 'info') {
    return {
      view: 'info',
      section: 'TODO',
      slug: null,
      lightboxIndex: null,
      storySlug: null,
      showInfo: true,
    };
  }

  return {
    view: 'grid',
    section: 'TODO',
    slug: null,
    lightboxIndex: null,
    storySlug: null,
    showInfo: false,
  };
}

export default function App() {
  const initialRoute = useMemo(() => parseHashRoute(window.location.hash), []);

  const [activeFilter, setActiveFilter] = useState(initialRoute.section);
  const [activeSlug, setActiveSlug] = useState(initialRoute.slug);
  const [showInfo, setShowInfo] = useState(initialRoute.showInfo);
  const [lightboxIndex, setLightboxIndex] = useState(initialRoute.lightboxIndex);
  const [activeStorySlug, setActiveStorySlug] = useState(initialRoute.storySlug);
  const [highlights, setHighlights] = useState([]);
  const [inverted, setInverted] = useState(false);
  const [curtainKey, setCurtainKey] = useState(0);
  const [curtainColor, setCurtainColor] = useState('#07070A');

  const timersRef = useRef([]);
  const lenisRef = useRef(null);
  const returnContextRef = useRef({
    section: initialRoute.section,
    scrollY: 0,
  });

  // Lenis smooth inertia scroll (Krea 3D / Melius / Arrakis / Zentry)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pausar Lenis cuando hay modal abierto (Lightbox o StoryViewer)
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (lightboxIndex !== null || activeStorySlug) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lightboxIndex, activeStorySlug]);

  // Carga dinámica de destacadas desde Google Drive (cacheada en sessionStorage)
  useEffect(() => {
    let active = true;
    loadBitacoraHighlights().then((items) => {
      if (active) setHighlights(items);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.polarity = inverted ? 'inverted' : 'normal';
  }, [inverted]);

  // Si entra directo por link compartido a #/apartado/...
  useEffect(() => {
    if (initialRoute.view === 'grid' && initialRoute.section !== 'TODO') {
      setTimeout(() => {
        const el = document.getElementById('proyectos');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      }, 40);
    }
  }, [initialRoute.view, initialRoute.section]);

  // Listener exclusivo de popstate (nunca dispara pushState dentro de useEffect)
  useEffect(() => {
    const handlePopState = (e) => {
      const route = parseHashRoute(window.location.hash);
      const state = e.state || {};

      if (route.view === 'story') {
        setShowInfo(false);
        setActiveStorySlug(route.storySlug);
        setActiveSlug(null);
        setLightboxIndex(null);
        return;
      }

      if (route.view === 'lightbox') {
        setShowInfo(false);
        setActiveStorySlug(null);
        setActiveSlug(route.slug);
        setLightboxIndex(route.lightboxIndex);
        return;
      }

      if (route.view === 'project') {
        setShowInfo(false);
        setActiveStorySlug(null);
        setActiveSlug(route.slug);
        setLightboxIndex(null);
        return;
      }

      if (route.view === 'info') {
        setShowInfo(true);
        setActiveStorySlug(null);
        setActiveSlug(null);
        setLightboxIndex(null);
        return;
      }

      const targetSection =
        state.section ||
        state.returnSection ||
        route.section ||
        returnContextRef.current.section ||
        'TODO';
      const targetScroll =
        typeof state.scrollY === 'number'
          ? state.scrollY
          : typeof state.returnScroll === 'number'
            ? state.returnScroll
            : returnContextRef.current.scrollY || 0;

      setShowInfo(false);
      setActiveFilter(targetSection);
      setActiveSlug(null);
      setLightboxIndex(null);
      setActiveStorySlug(null);

      requestAnimationFrame(() => {
        window.scrollTo(0, targetScroll);
      });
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
    setCurtainColor(nextInverted ? '#07070A' : '#F4F4F6');
    setCurtainKey((k) => k + 1);

    const t1 = setTimeout(() => {
      setInverted(nextInverted);
    }, 180);

    const t2 = setTimeout(() => {
      setCurtainKey(0);
    }, 440);

    timersRef.current.push(t1, t2);
  };

  // Cambiar de apartado en la barra de filtros (replaceState con #/apartado/<slug> o #/)
  const handleSelectFilter = useCallback(
    (section) => {
      setActiveFilter(section);
      setActiveStorySlug(null);

      if (activeSlug || showInfo) {
        setShowInfo(false);
        setActiveSlug(null);
        setLightboxIndex(null);
        window.history.pushState(
          { view: 'grid', section, scrollY: 0, fromApp: true },
          '',
          sectionToHash(section)
        );
      } else {
        window.history.replaceState(
          { view: 'grid', section, scrollY: window.scrollY },
          '',
          sectionToHash(section)
        );
      }
    },
    [activeSlug, showInfo]
  );

  // Saltar a una sección del home desde el header (incluso desde PostView o InfoView)
  const handleNavigateSection = useCallback(
    (sectionId) => {
      const wasSubView = Boolean(activeSlug) || showInfo || Boolean(activeStorySlug);
      if (wasSubView) {
        setShowInfo(false);
        setActiveStorySlug(null);
        setActiveSlug(null);
        setLightboxIndex(null);
        window.history.pushState(
          { view: 'grid', section: activeFilter, scrollY: 0, fromApp: true },
          '',
          sectionToHash(activeFilter)
        );
      }

      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, wasSubView ? 60 : 10);
    },
    [activeSlug, showInfo, activeStorySlug, activeFilter]
  );

  // Abrir proyecto desde la grilla, portada o INFO (pushState) o pasar a anterior/siguiente (replaceState)
  const handleSelectPost = useCallback(
    (post) => {
      if (!activeSlug) {
        if (!showInfo) {
          const savedScroll = window.scrollY;
          returnContextRef.current = { section: activeFilter, scrollY: savedScroll };

          window.history.replaceState(
            { view: 'grid', section: activeFilter, scrollY: savedScroll },
            '',
            sectionToHash(activeFilter)
          );
        }

        const { section: returnSection, scrollY: returnScroll } = returnContextRef.current;
        window.history.pushState(
          {
            view: 'project',
            slug: post.slug,
            returnSection,
            returnScroll,
            fromApp: true,
          },
          '',
          `#/proyecto/${encodeURIComponent(post.slug)}`
        );
      } else {
        const { section: returnSection, scrollY: returnScroll } = returnContextRef.current;
        window.history.replaceState(
          {
            view: 'project',
            slug: post.slug,
            returnSection,
            returnScroll,
            fromApp: Boolean(window.history.state?.fromApp),
          },
          '',
          `#/proyecto/${encodeURIComponent(post.slug)}`
        );
      }

      setShowInfo(false);
      setActiveStorySlug(null);
      setActiveSlug(post.slug);
      setLightboxIndex(null);
    },
    [activeSlug, showInfo, activeFilter]
  );

  const handleBack = useCallback(() => {
    if (window.history.state?.fromApp) {
      window.history.back();
      return;
    }

    window.history.replaceState({ view: 'grid', section: 'TODO', scrollY: 0 }, '', '#/');
    setShowInfo(false);
    setActiveFilter('TODO');
    setActiveSlug(null);
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('proyectos');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  }, []);

  const handleOpenLightbox = useCallback(
    (idx) => {
      if (!activeSlug) return;
      const { section: returnSection, scrollY: returnScroll } = returnContextRef.current;
      window.history.pushState(
        {
          view: 'lightbox',
          slug: activeSlug,
          index: idx,
          returnSection,
          returnScroll,
          fromApp: true,
        },
        '',
        `#/lightbox/${encodeURIComponent(activeSlug)}/${idx + 1}`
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
        `#/lightbox/${encodeURIComponent(activeSlug)}/${idx + 1}`
      );
      setLightboxIndex(idx);
    },
    [activeSlug]
  );

  const handleCloseLightbox = useCallback(() => {
    if (window.history.state?.view === 'lightbox') {
      window.history.back();
      return;
    }

    setLightboxIndex(null);
    if (activeSlug) {
      window.history.replaceState(
        {
          view: 'project',
          slug: activeSlug,
          returnSection: returnContextRef.current.section,
          returnScroll: returnContextRef.current.scrollY,
          fromApp: Boolean(window.history.state?.fromApp),
        },
        '',
        `#/proyecto/${encodeURIComponent(activeSlug)}`
      );
    }
  }, [activeSlug]);

  const handleOpenStory = useCallback(
    (item) => {
      const savedScroll = window.scrollY;
      returnContextRef.current = { section: activeFilter, scrollY: savedScroll };

      window.history.replaceState(
        { view: 'grid', section: activeFilter, scrollY: savedScroll },
        '',
        sectionToHash(activeFilter)
      );

      window.history.pushState(
        {
          view: 'story',
          highlightId: item.id,
          storySlug: item.slug,
          returnSection: activeFilter,
          returnScroll: savedScroll,
          fromApp: true,
        },
        '',
        `#/bitacora/${encodeURIComponent(item.slug)}`
      );

      setActiveStorySlug(item.slug);
    },
    [activeFilter]
  );

  const handleChangeStoryHighlight = useCallback(
    (nextIdx) => {
      const nextItem = highlights[nextIdx];
      if (!nextItem) return;
      const { section: returnSection, scrollY: returnScroll } = returnContextRef.current;

      window.history.replaceState(
        {
          view: 'story',
          highlightId: nextItem.id,
          storySlug: nextItem.slug,
          returnSection,
          returnScroll,
          fromApp: Boolean(window.history.state?.fromApp),
        },
        '',
        `#/bitacora/${encodeURIComponent(nextItem.slug)}`
      );

      setActiveStorySlug(nextItem.slug);
    },
    [highlights]
  );

  const handleCloseStory = useCallback(() => {
    if (window.history.state?.view === 'story' && window.history.state?.fromApp) {
      window.history.back();
      return;
    }

    window.history.replaceState(
      { view: 'grid', section: activeFilter, scrollY: returnContextRef.current.scrollY || 0 },
      '',
      sectionToHash(activeFilter)
    );
    setActiveStorySlug(null);
  }, [activeFilter]);

  const handleNavigateInfo = useCallback(() => {
    if (showInfo) return;

    if (!activeSlug) {
      const savedScroll = window.scrollY;
      returnContextRef.current = { section: activeFilter, scrollY: savedScroll };
      window.history.replaceState(
        { view: 'grid', section: activeFilter, scrollY: savedScroll },
        '',
        sectionToHash(activeFilter)
      );
    }

    const { section: returnSection, scrollY: returnScroll } = returnContextRef.current;
    window.history.pushState(
      { view: 'info', returnSection, returnScroll, fromApp: true },
      '',
      '#/info'
    );

    setShowInfo(true);
    setActiveStorySlug(null);
    setActiveSlug(null);
    setLightboxIndex(null);
  }, [showInfo, activeSlug, activeFilter]);

  const handleNavigateHome = useCallback(() => {
    if (activeSlug || showInfo || activeStorySlug || window.location.hash === '#/info') {
      window.history.pushState(
        { view: 'grid', section: activeFilter, scrollY: 0, fromApp: true },
        '',
        sectionToHash(activeFilter)
      );
    }
    setShowInfo(false);
    setActiveStorySlug(null);
    setActiveSlug(null);
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, [activeSlug, showInfo, activeStorySlug, activeFilter]);

  const activeIndex = useMemo(
    () => postsData.findIndex((p) => p.slug === activeSlug),
    [activeSlug]
  );

  const activePost = activeIndex >= 0 ? postsData[activeIndex] : null;
  const prevPost =
    activeIndex >= 0 ? postsData[(activeIndex - 1 + postsData.length) % postsData.length] : null;
  const nextPost = activeIndex >= 0 ? postsData[(activeIndex + 1) % postsData.length] : null;

  const activeStoryIndex = useMemo(() => {
    if (!activeStorySlug || highlights.length === 0) return -1;
    return highlights.findIndex(
      (h) => h.slug === activeStorySlug || h.id === activeStorySlug
    );
  }, [activeStorySlug, highlights]);

  const isSubView = Boolean(activePost) || showInfo;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      <CadCursor />

      {/* Cortina de barrido rápido (clip-path 420ms) al cambiar polaridad */}
      {curtainKey > 0 && (
        <div
          key={curtainKey}
          aria-hidden="true"
          className="polarity-curtain fixed inset-0 z-[90] pointer-events-none"
          style={{ backgroundColor: curtainColor }}
        />
      )}

      <Header
        activePost={Boolean(activePost)}
        activeInfo={showInfo}
        onNavigateHome={handleNavigateHome}
        onNavigateInfo={handleNavigateInfo}
        onNavigateSection={handleNavigateSection}
        inverted={inverted}
        onTogglePolarity={handleTogglePolarity}
      />

      {!isSubView && (
        <HeroCover
          posts={postsData}
          onSelectPost={handleSelectPost}
          onNavigateInfo={handleNavigateInfo}
        />
      )}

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
            onBack={handleBack}
            onSelectPost={handleSelectPost}
          />
        ) : showInfo ? (
          <InfoView
            posts={postsData}
            onBack={handleBack}
            onSelectPost={handleSelectPost}
          />
        ) : (
          <>
            <GallerySection
              posts={postsData}
              activeFilter={activeFilter}
              onSelectFilter={handleSelectFilter}
              onSelectPost={handleSelectPost}
            />
            <BitacoraSection highlights={highlights} onOpenStory={handleOpenStory} />
            <KreaSection />
            <InfoSection />
          </>
        )}
      </main>

      {activeStoryIndex >= 0 && (
        <StoryViewer
          highlights={highlights}
          activeHighlightIndex={activeStoryIndex}
          onChangeHighlight={handleChangeStoryHighlight}
          onClose={handleCloseStory}
        />
      )}
    </div>
  );
}

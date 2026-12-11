import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import postsData from './data/posts.json';
import { HeroCover } from './components/HeroCover';
import { Header } from './components/Header';
import { GallerySection } from './components/GallerySection';
import { KreaSection } from './components/KreaSection';
import { PostView } from './components/PostView';
import { InfoSection } from './components/InfoSection';
import { CadCursor } from './components/CadCursor';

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

  const lightboxMatch = clean.match(/^\/lightbox\/([^/]+)\/(\d+)$/);
  if (lightboxMatch) {
    const slug = decodeURIComponent(lightboxMatch[1]);
    const post = postsData.find((p) => p.slug === slug);
    if (post) {
      const idx = Math.max(0, Math.min(post.images.length - 1, Number(lightboxMatch[2]) - 1));
      return { view: 'lightbox', section: 'TODO', slug, lightboxIndex: idx };
    }
  }

  const projectMatch = clean.match(/^\/proyecto\/([^/]+)$/);
  if (projectMatch) {
    const slug = decodeURIComponent(projectMatch[1]);
    const post = postsData.find((p) => p.slug === slug);
    if (post) {
      return { view: 'project', section: 'TODO', slug, lightboxIndex: null };
    }
  }

  const sectionMatch = clean.match(/^\/apartado\/([^/]+)$/);
  if (sectionMatch) {
    const secSlug = decodeURIComponent(sectionMatch[1]);
    const section = SLUG_TO_SECTION[secSlug] || 'TODO';
    return { view: 'grid', section, slug: null, lightboxIndex: null };
  }

  if (clean === '/info' || clean === 'info') {
    return { view: 'info', section: 'TODO', slug: null, lightboxIndex: null };
  }

  return { view: 'grid', section: 'TODO', slug: null, lightboxIndex: null };
}

export default function App() {
  const initialRoute = useMemo(() => parseHashRoute(window.location.hash), []);

  const [activeFilter, setActiveFilter] = useState(initialRoute.section);
  const [activeSlug, setActiveSlug] = useState(initialRoute.slug);
  const [lightboxIndex, setLightboxIndex] = useState(initialRoute.lightboxIndex);
  const [inverted, setInverted] = useState(false);
  const [curtainKey, setCurtainKey] = useState(0);
  const [curtainColor, setCurtainColor] = useState('#0E0E10');

  const timersRef = useRef([]);
  const returnContextRef = useRef({
    section: initialRoute.section,
    scrollY: 0,
  });

  useEffect(() => {
    document.documentElement.dataset.polarity = inverted ? 'inverted' : 'normal';
  }, [inverted]);

  // Si entra directo por link compartido a #/info o #/apartado/...
  useEffect(() => {
    if (initialRoute.view === 'info') {
      setTimeout(() => {
        const el = document.getElementById('info');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else if (initialRoute.view === 'grid' && initialRoute.section !== 'TODO') {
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

      if (route.view === 'lightbox') {
        setActiveSlug(route.slug);
        setLightboxIndex(route.lightboxIndex);
        return;
      }

      if (route.view === 'project') {
        setActiveSlug(route.slug);
        setLightboxIndex(null);
        return;
      }

      if (route.view === 'info') {
        setActiveSlug(null);
        setLightboxIndex(null);
        setTimeout(() => {
          const el = document.getElementById('info');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
        return;
      }

      // Volviendo a la grilla: restaurar el apartado exacto y la posición de scroll previa
      const targetSection =
        state.section || state.returnSection || route.section || returnContextRef.current.section || 'TODO';
      const targetScroll =
        typeof state.scrollY === 'number'
          ? state.scrollY
          : typeof state.returnScroll === 'number'
            ? state.returnScroll
            : returnContextRef.current.scrollY || 0;

      setActiveFilter(targetSection);
      setActiveSlug(null);
      setLightboxIndex(null);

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

  // Cambiar de apartado en la barra de filtros (replaceState con #/apartado/<slug> o #/)
  const handleSelectFilter = useCallback(
    (section) => {
      setActiveFilter(section);

      if (activeSlug) {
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

      setTimeout(() => {
        const el = document.getElementById('proyectos');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 30);
    },
    [activeSlug]
  );

  // Abrir proyecto desde la grilla (pushState) o pasar a anterior/siguiente (replaceState conservando retorno)
  const handleSelectPost = useCallback(
    (post) => {
      if (!activeSlug) {
        const savedScroll = window.scrollY;
        returnContextRef.current = { section: activeFilter, scrollY: savedScroll };

        // Guardar estado actual en la entrada de la grilla antes de apilar el proyecto
        window.history.replaceState(
          { view: 'grid', section: activeFilter, scrollY: savedScroll },
          '',
          sectionToHash(activeFilter)
        );

        window.history.pushState(
          {
            view: 'project',
            slug: post.slug,
            returnSection: activeFilter,
            returnScroll: savedScroll,
            fromApp: true,
          },
          '',
          `#/proyecto/${encodeURIComponent(post.slug)}`
        );
      } else {
        // ← ANTERIOR / SIGUIENTE →: replaceState conservando el apartado y scroll originales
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

      setActiveSlug(post.slug);
      setLightboxIndex(null);
    },
    [activeSlug, activeFilter]
  );

  // Botón visual ← VOLVER: llama a history.back() o vuelve a #/ si entró por link externo
  const handleBackFromPost = useCallback(() => {
    if (window.history.state?.fromApp) {
      window.history.back();
      return;
    }

    window.history.replaceState({ view: 'grid', section: 'TODO', scrollY: 0 }, '', '#/');
    setActiveFilter('TODO');
    setActiveSlug(null);
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('proyectos');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  }, []);

  // Lightbox con pushState para que Atrás cierre primero el Lightbox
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

  // Navegar a INFO con pushState guardando el apartado y scroll anterior
  const handleNavigateInfo = useCallback(() => {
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

    setActiveSlug(null);
    setLightboxIndex(null);

    setTimeout(() => {
      const el = document.getElementById('info');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }, [activeSlug, activeFilter]);

  // Clic en el monograma del header: volver arriba a la portada
  const handleNavigateHome = useCallback(() => {
    if (activeSlug || window.location.hash === '#/info') {
      window.history.pushState(
        { view: 'grid', section: activeFilter, scrollY: 0, fromApp: true },
        '',
        sectionToHash(activeFilter)
      );
    }
    setActiveSlug(null);
    setLightboxIndex(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, [activeSlug, activeFilter]);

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
        onSelectFilter={handleSelectFilter}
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
            <KreaSection />
            <InfoSection />
          </>
        )}
      </main>
    </div>
  );
}

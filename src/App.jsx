import React, { useMemo, useState } from 'react';
import projectsData from './data/projects.json';
import instagramData from './data/instagram.json';
import { HeroCover } from './components/HeroCover';
import { Header } from './components/Header';
import { ArchiveSection } from './components/ArchiveSection';
import { ProjectDossier } from './components/ProjectDossier';
import { BitacoraSection } from './components/BitacoraSection';
import { InfoSection } from './components/InfoSection';

export default function App() {
  const [viewMode, setViewMode] = useState('grid');
  const [activeProjectId, setActiveProjectId] = useState(null);

  const activeIndex = useMemo(
    () => projectsData.findIndex((p) => p.id === activeProjectId),
    [activeProjectId]
  );

  const activeProject = activeIndex >= 0 ? projectsData[activeIndex] : null;
  const prevProject =
    activeIndex >= 0
      ? projectsData[(activeIndex - 1 + projectsData.length) % projectsData.length]
      : null;
  const nextProject =
    activeIndex >= 0 ? projectsData[(activeIndex + 1) % projectsData.length] : null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Portada 100vh estilo castrovincicosentino.com.ar */}
      {!activeProject && <HeroCover />}

      {/* Header fijo debajo de la portada */}
      <Header
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        activeDossier={Boolean(activeProject)}
        onCloseDossier={() => setActiveProjectId(null)}
      />

      <main className="flex-1">
        {activeProject ? (
          <ProjectDossier
            project={activeProject}
            prevProject={prevProject}
            nextProject={nextProject}
            onClose={() => setActiveProjectId(null)}
            onSelectProject={(proj) => setActiveProjectId(proj.id)}
          />
        ) : (
          <>
            <ArchiveSection
              projects={projectsData}
              viewMode={viewMode}
              onChangeViewMode={setViewMode}
              onSelectProject={(proj) => setActiveProjectId(proj.id)}
            />
            <BitacoraSection posts={instagramData} />
            <InfoSection />
          </>
        )}
      </main>

      <footer className="bg-[#F7F7F7] border-t border-[#CCCCCC] py-6">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="brand-signature text-[11px] text-[#1A1A1E]">
            ILT / ARQ. — Ignacio Luca Tovagliari.
          </span>
          <span className="tech-label text-[#66666A]">
            Archivo de Arquitectura · FADU UBA · Buenos Aires
          </span>
        </div>
      </footer>
    </div>
  );
}

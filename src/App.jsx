import React, { useCallback, useState } from 'react';
import { PROJECTS } from './data/projects';
import { ESSAYS } from './data/essays';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ArchiveSection } from './components/ArchiveSection';
import { EssaysSection } from './components/EssaysSection';
import { InfoSection } from './components/InfoSection';
import { ProjectModal } from './components/ProjectModal';
import { EssayModal } from './components/EssayModal';

export default function App() {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedEssay, setSelectedEssay] = useState(null);

  const featuredProject = PROJECTS[0];

  const handleNavigateProject = useCallback(
    (direction) => {
      if (!selectedProject) return;
      const index = PROJECTS.findIndex((p) => p.id === selectedProject.id);
      const nextIndex = (index + direction + PROJECTS.length) % PROJECTS.length;
      setSelectedProject(PROJECTS[nextIndex]);
    },
    [selectedProject]
  );

  const handleNavigateEssay = useCallback(
    (direction) => {
      if (!selectedEssay) return;
      const index = ESSAYS.findIndex((e) => e.id === selectedEssay.id);
      const nextIndex = (index + direction + ESSAYS.length) % ESSAYS.length;
      setSelectedEssay(ESSAYS[nextIndex]);
    },
    [selectedEssay]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header viewMode={viewMode} onChangeViewMode={setViewMode} />

      <main className="flex-1">
        <Hero
          featuredProject={featuredProject}
          onSelectProject={setSelectedProject}
          totalProjects={PROJECTS.length}
          totalEssays={ESSAYS.length}
        />
        <ArchiveSection
          projects={PROJECTS}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          onSelectProject={setSelectedProject}
        />
        <EssaysSection essays={ESSAYS} onSelectEssay={setSelectedEssay} />
        <InfoSection />
      </main>

      <footer className="bg-white border-t border-[#D8D8DC] py-6">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="font-light tracking-[0.2em] text-xs text-[#222228]">
            ILT / ARQ. — Ignacio Luca Tovagliari.
          </span>
          <span className="tech-label text-[#6E6E77]">
            Archivo de Arquitectura · MMO · FADU UBA · Buenos Aires
          </span>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />

      <EssayModal
        essay={selectedEssay}
        onClose={() => setSelectedEssay(null)}
        onNavigate={handleNavigateEssay}
      />
    </div>
  );
}

import React, { useCallback, useState } from 'react';
import { PROJECTS } from './data/projects';
import { ESSAYS } from './data/essays';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ArchiveSection } from './components/ArchiveSection';
import { EssaysSection } from './components/EssaysSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { EssayModal } from './components/EssayModal';

export default function App() {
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
    <>
      <Header />
      <main>
        <Hero
          featuredProject={featuredProject}
          onSelectProject={setSelectedProject}
          totalProjects={PROJECTS.length}
          totalEssays={ESSAYS.length}
        />
        <ArchiveSection projects={PROJECTS} onSelectProject={setSelectedProject} />
        <EssaysSection essays={ESSAYS} onSelectEssay={setSelectedEssay} />
        <AboutSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>ILT_ARQ · IGNACIO LUCA TOVAGLIARI — ARCHIVO DE ARQUITECTURA</span>
          <span>MAESTRO MAYOR DE OBRAS · FADU UBA · BUENOS AIRES</span>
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
    </>
  );
}

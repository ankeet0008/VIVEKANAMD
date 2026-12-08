/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AcademicStageKey, PageRoute } from './data/schoolData';
import { usePictureAnimations } from './hooks/usePictureAnimations';
import { Header } from './components/Header';
import { Footer, LegalDocType } from './components/Footer';
import { FeeStructureModal } from './components/FeeStructureModal';
import {
  GalleryLightbox,
  LegalModal,
  NewsEventsModal,
} from './components/InfoModals';
import {
  runVskHeroAndHeaderReveal,
  shouldPlayVskLoader,
  VskPageLoader,
} from './components/VskPageLoader';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AcademicsLevelPage } from './pages/AcademicsLevelPage';
import { AdmissionsPage } from './pages/AdmissionsPage';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Vivekananda Shikya Kendra — Kuruda, Balasore, Odisha',
  about: 'About — Vivekananda Shikya Kendra, Kuruda',
  academics: 'Academics — Vivekananda Shikya Kendra, Kuruda',
  'academics-level': 'Class Level Programme — Vivekananda Shikya Kendra, Kuruda',
  admissions: 'Admissions — Vivekananda Shikya Kendra, Kuruda',
};

function parseHashRoute(): { page: PageRoute; stage: AcademicStageKey } {
  const hash = window.location.hash.replace('#', '');
  if (hash.startsWith('academics-level')) {
    const [, stageParam] = hash.split('/');
    if (
      stageParam === 'preprimary' ||
      stageParam === 'primary' ||
      stageParam === 'middle' ||
      stageParam === 'secondary'
    ) {
      return { page: 'academics-level', stage: stageParam };
    }
    return { page: 'academics-level', stage: 'middle' };
  }
  if (hash === 'about' || hash === 'academics' || hash === 'admissions') {
    return { page: hash, stage: 'middle' };
  }
  return { page: 'home', stage: 'middle' };
}

export default function App() {
  const initial = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [selectedStage, setSelectedStage] = useState<AcademicStageKey>(initial.stage);
  const [loaderActive, setLoaderActive] = useState<boolean>(
    () => initial.page === 'home' && shouldPlayVskLoader()
  );
  const loaderUsedOnHomeRef = useRef<boolean>(loaderActive);
  const heroRevealCleanupRef = useRef<(() => void) | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  usePictureAnimations(mainRef, [currentPage, selectedStage, loaderActive], {
    skipHeroEntrance: currentPage === 'home' && loaderUsedOnHomeRef.current,
    loaderActive,
  });

  useEffect(() => {
    return () => {
      heroRevealCleanupRef.current?.();
    };
  }, []);

  const handleLoaderComplete = useCallback((withReveal: boolean) => {
    setLoaderActive(false);
    if (withReveal) {
      heroRevealCleanupRef.current = runVskHeroAndHeaderReveal();
    }
  }, []);
  const [feesOpen, setFeesOpen] = useState(false);
  const [newsOpen, setNewsOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [lightboxItem, setLightboxItem] = useState<{
    src: string;
    alt: string;
    caption: string;
    detail: string;
  } | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      if (next.page === 'academics-level') {
        setSelectedStage(next.stage);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (
      page: PageRoute,
      options?: { sectionId?: string; stage?: AcademicStageKey }
    ) => {
      const targetStage = options?.stage ?? selectedStage;
      if (options?.stage) {
        setSelectedStage(options.stage);
      }

      const nextHash =
        page === 'home'
          ? ''
          : page === 'academics-level'
            ? `#academics-level/${targetStage}`
            : `#${page}`;

      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash || window.location.pathname);
      }

      setCurrentPage(page);

      const sectionId = options?.sectionId;
      requestAnimationFrame(() => {
        if (!sectionId || sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }, 50);
        }
      });
    },
    [selectedStage]
  );

  const handleSelectStage = (stage: AcademicStageKey) => {
    setSelectedStage(stage);
    window.history.replaceState(null, '', `#academics-level/${stage}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      {/* BEGIN VSK LETTER-MASK LOADER */}
      {loaderActive && <VskPageLoader onComplete={handleLoaderComplete} />}
      {/* END VSK LETTER-MASK LOADER */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenFees={() => setFeesOpen(true)}
        onOpenNews={() => setNewsOpen(true)}
      />

      <main ref={mainRef} id="top" className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectGalleryItem={(item) => setLightboxItem(item)}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'academics' && <AcademicsPage onNavigate={handleNavigate} />}
        {currentPage === 'academics-level' && (
          <AcademicsLevelPage
            selectedStage={selectedStage}
            onSelectStage={handleSelectStage}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'admissions' && (
          <AdmissionsPage onOpenFees={() => setFeesOpen(true)} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenNews={() => setNewsOpen(true)}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <FeeStructureModal open={feesOpen} onClose={() => setFeesOpen(false)} />
      <NewsEventsModal
        open={newsOpen}
        onClose={() => setNewsOpen(false)}
        onGoToAdmissions={() => handleNavigate('admissions', { sectionId: 'top' })}
      />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
      <GalleryLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}

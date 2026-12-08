import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AcademicStageKey, IMAGES, PageRoute } from '../data/schoolData';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: { sectionId?: string; stage?: AcademicStageKey }) => void;
  onOpenFees: () => void;
  onOpenNews: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenFees,
  onOpenNews,
}) => {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAcademicsOpen, setMobileAcademicsOpen] = useState(false);

  const megaMenuRef = useRef<HTMLDivElement>(null);
  const megaMenuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleDocClick = (e: MouseEvent) => {
      if (
        megaMenuRef.current &&
        !megaMenuRef.current.contains(e.target as Node) &&
        megaMenuBtnRef.current &&
        !megaMenuBtnRef.current.contains(e.target as Node)
      ) {
        setMegaMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    `font-label text-label-md uppercase whitespace-nowrap shrink-0 pb-1 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal ${
      active
        ? 'text-on-surface border-b border-charcoal'
        : 'text-on-surface-muted hover:text-on-surface'
    }`;

  const handleStageLink = (stage: AcademicStageKey) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    onNavigate('academics-level', { stage });
  };

  const handleNav = (page: PageRoute, sectionId?: string) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    onNavigate(page, { sectionId });
  };

  return (
    <>
      <header data-vsk-header className="sticky top-0 z-40 bg-surface border-b border-hairline">
        {/* Top Utility Bar */}
        <div className="border-b border-hairline bg-surface-container py-gutter-xs px-gutter-lg">
          <p className="text-center font-label text-label-md uppercase text-on-surface-muted tracking-widest">
            ACADEMICS · CHARACTER · SPORTS
          </p>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg relative">
          {/* Brand / Crest */}
          <button
            type="button"
            onClick={() => handleNav('home', 'top')}
            className="flex items-center gap-gutter-md min-w-0 text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal"
          >
            <div className="w-11 h-11 border border-hairline shrink-0 overflow-hidden bg-surface-container">
              <SmartImage
                src={IMAGES.crest}
                alt="Vivekananda Shikya Kendra Crest"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-headline-sm text-on-surface leading-tight whitespace-nowrap truncate">
                Vivekananda Shikya Kendra
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-muted mt-1 whitespace-nowrap">
                Kuruda · Balasore
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => handleNav('home', 'top')}
              className={navLinkClass(currentPage === 'home')}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('about', 'top')}
              className={navLinkClass(currentPage === 'about')}
            >
              About
            </button>

            {/* Academics Mega Dropdown Trigger */}
            <div className="relative flex items-center">
              <button
                ref={megaMenuBtnRef}
                type="button"
                aria-expanded={megaMenuOpen}
                aria-controls="academics-mega-menu"
                onClick={(e) => {
                  e.stopPropagation();
                  setMegaMenuOpen((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1 ${navLinkClass(
                  currentPage === 'academics' || currentPage === 'academics-level'
                )}`}
              >
                <span>Academics</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-state-change ${
                    megaMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav('admissions', 'top')}
              className={navLinkClass(currentPage === 'admissions')}
            >
              Admissions
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'signature-program')}
              className={navLinkClass(false)}
            >
              Campus Life
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'life-at-vsk')}
              className={navLinkClass(false)}
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenNews();
              }}
              className={navLinkClass(false)}
            >
              News &amp; Events
            </button>
            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenFees();
              }}
              className={navLinkClass(false)}
            >
              Fees
            </button>
            <button
              type="button"
              onClick={() => handleNav(currentPage, 'footer-contact')}
              className={navLinkClass(false)}
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() =>
                handleNav(
                  currentPage === 'admissions' ? 'admissions' : currentPage,
                  currentPage === 'admissions' ? 'admission-form' : 'enquire'
                )
              }
              className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-lg py-gutter-sm rounded-none uppercase transition-colors duration-state-change ease-state-change hover:bg-charcoal hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg uppercase">Enquire</span>
            </button>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen(true)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 border border-hairline text-charcoal hover:border-charcoal transition-colors duration-state-change shrink-0"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Academics Mega Menu Panel */}
        {megaMenuOpen && (
          <div
            ref={megaMenuRef}
            id="academics-mega-menu"
            className="absolute left-0 right-0 top-full bg-surface border-b border-hairline z-50 shadow-sm"
            role="region"
            aria-label="Academics programmes"
          >
            <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-xl grid grid-cols-5 gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm border-r border-hairline pr-gutter-lg">
                <button
                  type="button"
                  onClick={() => handleStageLink('preprimary')}
                  className="text-left font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface"
                >
                  Pre-Primary
                </button>
                <ul className="flex flex-col gap-gutter-xs mt-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('preprimary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Nursery
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('preprimary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Lower Kindergarten (LKG)
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('preprimary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Upper Kindergarten (UKG)
                    </button>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-gutter-sm border-r border-hairline pr-gutter-lg">
                <button
                  type="button"
                  onClick={() => handleStageLink('primary')}
                  className="text-left font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface"
                >
                  Primary (I–V)
                </button>
                <ul className="flex flex-col gap-gutter-xs mt-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('primary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Foundational Literacy &amp; Numeracy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('primary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Odia, English &amp; Hindi
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('primary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Environmental Studies
                    </button>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-gutter-sm border-r border-hairline pr-gutter-lg">
                <button
                  type="button"
                  onClick={() => handleStageLink('middle')}
                  className="text-left font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface"
                >
                  Middle School (VI–VIII)
                </button>
                <ul className="flex flex-col gap-gutter-xs mt-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('middle')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Mathematics &amp; Sciences
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('middle')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      History, Civics &amp; Geography
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('middle')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Sanskrit &amp; Computer Studies
                    </button>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-gutter-sm border-r border-hairline pr-gutter-lg">
                <button
                  type="button"
                  onClick={() => handleStageLink('secondary')}
                  className="text-left font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface"
                >
                  Secondary (IX–X)
                </button>
                <ul className="flex flex-col gap-gutter-xs mt-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('secondary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      BSE Odisha Board Preparation
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('secondary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Laboratory Practicum
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleStageLink('secondary')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Academic Mentorship
                    </button>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => handleNav('academics', 'top')}
                  className="text-left font-label text-label-md uppercase text-on-surface-muted hover:text-on-surface"
                >
                  All Programmes
                </button>
                <ul className="flex flex-col gap-gutter-xs mt-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNav('academics', 'top')}
                      className="text-left font-body text-body-sm text-on-surface font-medium hover:text-on-surface-muted transition-colors"
                    >
                      Overview: Nursery to Class X →
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNav('academics', 'beyond')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Yoga &amp; Value Education
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNav('academics', 'beyond')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      Science &amp; Literary Clubs
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNav('academics', 'beyond')}
                      className="text-left font-body text-body-sm text-on-surface hover:text-on-surface-muted transition-colors"
                    >
                      State Olympiads &amp; Field Trips
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* MOBILE FULL-SCREEN IVORY MENU */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-surface text-on-surface overflow-y-auto p-gutter-lg flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between pb-gutter-md border-b border-hairline">
              <span className="font-headline text-headline-sm">Vivekananda Shikya Kendra</span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center w-11 h-11 border border-hairline text-charcoal"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md py-gutter-xl">
              <button
                type="button"
                onClick={() => handleNav('home', 'top')}
                className="text-left font-headline text-headline-md text-on-surface py-1"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleNav('about', 'top')}
                className="text-left font-headline text-headline-md text-on-surface py-1"
              >
                About
              </button>
              <div className="border-y border-hairline py-gutter-md">
                <button
                  type="button"
                  aria-expanded={mobileAcademicsOpen}
                  onClick={() => setMobileAcademicsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between font-headline text-headline-md text-on-surface"
                >
                  <span>Academics</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-state-change ${
                      mobileAcademicsOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileAcademicsOpen && (
                  <div className="pt-gutter-md pl-gutter-md flex flex-col gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => handleNav('academics', 'top')}
                      className="text-left font-label text-label-md uppercase text-on-surface py-1"
                    >
                      Academics Overview →
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStageLink('preprimary')}
                      className="text-left font-label text-label-md uppercase text-on-surface-muted py-1"
                    >
                      Pre-Primary: Nursery, LKG, UKG
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStageLink('primary')}
                      className="text-left font-label text-label-md uppercase text-on-surface-muted py-1"
                    >
                      Primary: Classes I–V
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStageLink('middle')}
                      className="text-left font-label text-label-md uppercase text-on-surface-muted py-1"
                    >
                      Middle School: Classes VI–VIII
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStageLink('secondary')}
                      className="text-left font-label text-label-md uppercase text-on-surface-muted py-1"
                    >
                      Secondary: Classes IX–X
                    </button>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleNav('admissions', 'top')}
                className="text-left font-headline text-headline-md text-on-surface py-1"
              >
                Admissions
              </button>
              <button
                type="button"
                onClick={() => handleNav('home', 'signature-program')}
                className="text-left font-headline text-headline-md text-on-surface py-1"
              >
                Campus Life
              </button>
              <button
                type="button"
                onClick={() => handleNav('home', 'life-at-vsk')}
                className="text-left font-headline text-headline-md text-on-surface py-1"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenNews();
                }}
                className="text-left font-headline text-headline-md text-on-surface py-1"
              >
                News &amp; Events
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFees();
                }}
                className="text-left font-headline text-headline-md text-on-surface py-1"
              >
                Fees
              </button>
              <button
                type="button"
                onClick={() => handleNav(currentPage, 'footer-contact')}
                className="text-left font-headline text-headline-md text-on-surface py-1"
              >
                Contact
              </button>
            </nav>
          </div>
          <div className="pt-gutter-lg border-t border-hairline">
            <button
              type="button"
              onClick={() => handleNav(currentPage, 'enquire')}
              className="w-full inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-md uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg uppercase">Begin Your Journey</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

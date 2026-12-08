import React from 'react';
import {
  ACADEMIC_STAGES,
  AcademicStageKey,
  IMAGES,
  PageRoute,
} from '../data/schoolData';
import { SmartImage } from '../components/SmartImage';

interface AcademicsLevelPageProps {
  selectedStage: AcademicStageKey;
  onSelectStage: (stage: AcademicStageKey) => void;
  onNavigate: (page: PageRoute, options?: { sectionId?: string; stage?: AcademicStageKey }) => void;
}

const STAGE_ORDER: AcademicStageKey[] = ['preprimary', 'primary', 'middle', 'secondary'];

export const AcademicsLevelPage: React.FC<AcademicsLevelPageProps> = ({
  selectedStage,
  onSelectStage,
  onNavigate,
}) => {
  const stage = ACADEMIC_STAGES[selectedStage];

  return (
    <>
      {/* 1. HERO */}
      <section className="relative w-full min-h-[460px] lg:min-h-[520px] flex items-end bg-scrim overflow-hidden">
        <SmartImage
          src={IMAGES.academicsLevelHero}
          alt="VSK students reading and writing attentively with teacher guidance"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          animateRole="hero"
          fallbackLabel={stage.label}
        />
        <div className="absolute inset-0 bg-scrim/70" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('academics', { sectionId: 'top' })}
              className="text-left font-label text-label-md uppercase text-ivory hover:underline w-fit"
            >
              ← All Academic Stages
            </button>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-ivory text-balance">
              {stage.titlePrefix}
              <em className="italic font-normal">{stage.titleEmphasis}</em>.
            </h1>
            <p className="font-body text-body-lg text-ivory max-w-prose text-pretty">
              {stage.sub}
            </p>
          </div>
        </div>
      </section>

      {/* LEVEL TEMPLATE SWITCHER BAR */}
      <section className="bg-surface-container border-b border-hairline py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-wrap items-center gap-gutter-md">
          <span className="font-label text-label-md uppercase text-on-surface-muted mr-gutter-sm">
            Preview Stage:
          </span>
          {STAGE_ORDER.map((key) => {
            const item = ACADEMIC_STAGES[key];
            const isActive = key === selectedStage;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectStage(key)}
                className={`font-label text-label-md uppercase px-gutter-md py-gutter-xs border transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-charcoal bg-charcoal text-ivory'
                    : 'border-hairline bg-surface text-on-surface-muted hover:border-charcoal hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. OVERVIEW & SUBJECTS OFFERED */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Stage Overview
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {stage.heading}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              {stage.body}
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Subjects Offered
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-xl divide-y divide-hairline border-t border-b border-hairline">
              {stage.subjects.map((subject) => (
                <div key={subject} className="py-gutter-md">
                  <p className="font-headline text-headline-sm text-on-surface">{subject}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. DAILY SCHEDULE & ASSESSMENT APPROACH */}
      <section className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Daily Rhythm
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Daily Schedule
            </h2>
            <div className="flex flex-col divide-y divide-hairline border-t border-b border-hairline bg-surface px-gutter-lg">
              {stage.schedule.map((slot) => (
                <div
                  key={slot.time}
                  className="py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm sm:gap-gutter-md"
                >
                  <span className="font-label text-label-md uppercase text-on-surface-muted tabular-nums shrink-0">
                    {slot.time}
                  </span>
                  <span className="font-body text-body-md text-on-surface sm:text-right">
                    {slot.activity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Evaluation
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Assessment Approach
            </h2>
            <div className="bg-surface border border-hairline p-gutter-xl flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Progress is tracked through continuous, low-stress observation rather than sudden year-end pressure:
              </p>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-muted">
                <li className="border-b border-hairline pb-gutter-xs">
                  <strong className="text-on-surface">Fortnightly Recitations:</strong> Oral reading and mental math check-ins.
                </li>
                <li className="border-b border-hairline pb-gutter-xs">
                  <strong className="text-on-surface">Lab &amp; Project Portfolios:</strong> Hands-on notebooks reviewed each month.
                </li>
                <li>
                  <strong className="text-on-surface">Half-Yearly &amp; Annual Exams:</strong> Aligned with BSE Odisha standards.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. IMAGE GALLERY */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              In the Classroom
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Moments from this Stage
            </h2>
          </div>
          <div data-picture-gallery className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {stage.moments.map((moment) => (
              <div
                key={moment.alt}
                data-picture-card
                className="aspect-[4/3] overflow-hidden bg-surface-container group"
              >
                <SmartImage
                  src={moment.src}
                  alt={moment.alt}
                  animateRole="gallery"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel={stage.label}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA BAND */}
      <section className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline">
        <div className="max-w-4xl mx-auto px-gutter-lg lg:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
          <span className="font-label text-label-lg uppercase text-on-surface-muted">
            CONSIDERING ADMISSION?
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Begin a conversation about your child’s future.
          </h2>
          <div className="pt-gutter-xs">
            <button
              type="button"
              onClick={() => onNavigate('admissions', { sectionId: 'top' })}
              className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-md rounded-none uppercase transition-colors duration-state-change ease-state-change hover:bg-charcoal hover:text-ivory whitespace-nowrap"
            >
              <span className="font-label text-label-lg uppercase">Begin Your Journey</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

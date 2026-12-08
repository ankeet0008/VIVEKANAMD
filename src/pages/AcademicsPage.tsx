import React from 'react';
import { AcademicStageKey, IMAGES, PageRoute } from '../data/schoolData';
import { SmartImage } from '../components/SmartImage';

interface AcademicsPageProps {
  onNavigate: (page: PageRoute, options?: { sectionId?: string; stage?: AcademicStageKey }) => void;
}

const STAGES_LIST: {
  key: AcademicStageKey;
  indexLabel: string;
  title: string;
  desc: string;
  cta: string;
  img: string;
  alt: string;
}[] = [
  {
    key: 'preprimary',
    indexLabel: '01 · Pre-Primary (Nursery, LKG, UKG)',
    title: 'Wonder, rhythm, and early language',
    desc: 'Play-based sensory learning, storytelling in Odia and English, nature walks, and joyful social habits.',
    cta: 'Explore Pre-Primary →',
    img: IMAGES.lifeClassroom,
    alt: 'Pre-Primary classroom learning',
  },
  {
    key: 'primary',
    indexLabel: '02 · Primary (Classes I–V)',
    title: 'Foundational literacy & numeracy',
    desc: 'Structured reading, mental arithmetic, environmental observation, and daily handwriting and recitation practice.',
    cta: 'Explore Primary →',
    img: IMAGES.lifeLibrary,
    alt: 'Primary students reading in the library',
  },
  {
    key: 'middle',
    indexLabel: '03 · Middle School (Classes VI–VIII)',
    title: 'Disciplined inquiry across subjects',
    desc: 'Dedicated Physics, Chemistry, Biology, Social Studies, Sanskrit, and Computer Science with regular lab work.',
    cta: 'Explore Middle School →',
    img: IMAGES.lifeScience,
    alt: 'Middle school science laboratory practicum',
  },
  {
    key: 'secondary',
    indexLabel: '04 · Secondary (Classes IX–X)',
    title: 'BSE Odisha Board readiness & poise',
    desc: 'Focused HSC board preparation, mock examinations, career guidance, and calm faculty mentorship.',
    cta: 'Explore Secondary →',
    img: IMAGES.lifeStudy,
    alt: 'Secondary board study notebooks and books',
  },
];

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative w-full min-h-[480px] lg:min-h-[540px] flex items-end bg-scrim overflow-hidden">
        <SmartImage
          src={IMAGES.academicsHero}
          alt="Sunlit classroom with warm teak desks at Vivekananda Shikya Kendra"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          animateRole="hero"
          fallbackLabel="BSE Odisha Academics"
        />
        <div className="absolute inset-0 bg-scrim/70" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-ivory">
              BSE Odisha Curriculum · Nursery–X
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-ivory text-balance">
              Learning that awakens quiet <em className="italic font-normal">curiosity</em>.
            </h1>
            <p className="font-body text-body-lg text-ivory max-w-prose text-pretty">
              Our academic programme follows the Board of Secondary Education (BSE), Odisha—enriched with bilingual fluency, laboratory inquiry, and unhurried mentorship.
            </p>
          </div>
        </div>
      </section>

      {/* 2. CURRICULUM & TEACHING APPROACH */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Pedagogy
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Board rigour paired with calm individual attention
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              We believe strong board results are the natural outcome of steady daily habits, not last-minute coaching. With a 20:1 student-teacher ratio, teachers notice how each child thinks and reads.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <div className="bg-surface-container p-gutter-xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                01 · Language Fluency
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Odia, English &amp; Sanskrit
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Children build deep roots in their mother tongue alongside confident spoken and written English, plus Sanskrit from Middle School.
              </p>
            </div>
            <div className="bg-surface-container p-gutter-xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                02 · Concept Mastery
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Mathematics &amp; Sciences
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Daily problem-solving workshops and hands-on lab sessions ensure formulas are understood from first principles.
              </p>
            </div>
            <div className="bg-surface-container p-gutter-xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                03 · Continuous Review
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Gentle Assessment
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Weekly oral recitations, notebook feedback, and term evaluations keep parents informed without exam anxiety.
              </p>
            </div>
            <div className="bg-surface-container p-gutter-xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                04 · Mentorship
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Parent Partnership
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Bimonthly parent-teacher dialogues in Kuruda review academic progress, reading habits, and emotional wellbeing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR ACADEMIC LEVELS */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl mb-section-sm">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Stages of Learning
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Four Stages from Nursery to Class X
            </h2>
          </div>

          <div data-picture-gallery className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {STAGES_LIST.map((stage) => (
              <article key={stage.key} data-picture-card className="border border-hairline bg-surface flex flex-col group">
                <div className="aspect-[16/10] overflow-hidden bg-surface-container">
                  <SmartImage
                    src={stage.img}
                    alt={stage.alt}
                    animateRole="gallery"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackLabel={stage.title}
                  />
                </div>
                <div className="p-gutter-xl flex flex-col justify-between flex-1 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg uppercase text-on-surface-muted">
                      {stage.indexLabel}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface">{stage.title}</h3>
                    <p className="font-body text-body-md text-on-surface-muted text-pretty">
                      {stage.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('academics-level', { stage: stage.key })}
                    className="text-left inline-flex items-center gap-1 font-label text-label-lg uppercase text-charcoal hover:text-on-surface-muted transition-colors pt-gutter-sm border-t border-hairline"
                  >
                    {stage.cta}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEYOND THE CLASSROOM */}
      <section
        id="beyond"
        className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl mb-section-sm">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Co-Curricular Life
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Beyond the Classroom
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="bg-surface border border-hairline p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-muted">01</span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Clubs &amp; Societies
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                Science Explorers, Odia Sahitya Sabha, Eco-Stewards, and Heritage Choir.
              </p>
            </div>
            <div className="bg-surface border border-hairline p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-muted">02</span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Yoga &amp; Value Education
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                Daily morning pranayama, asanas, and stories of character and service.
              </p>
            </div>
            <div className="bg-surface border border-hairline p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-muted">03</span>
              <h3 className="font-headline text-headline-sm text-on-surface">State Olympiads</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                Guided preparation for Mathematics, Science, and General Knowledge Olympiads.
              </p>
            </div>
            <div className="bg-surface border border-hairline p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-on-surface-muted">04</span>
              <h3 className="font-headline text-headline-sm text-on-surface">Field Trips</h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                Annual educational visits to Chandipur coast, Balasore museums, and local farms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA BAND */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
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
              className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-md rounded-none uppercase transition-colors duration-state-change ease-state-change hover:bg-charcoal hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal whitespace-nowrap"
            >
              <span className="font-label text-label-lg uppercase">Begin Your Journey</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

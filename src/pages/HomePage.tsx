import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import {
  AcademicStageKey,
  IMAGES,
  LIFE_AT_VSK_GALLERY,
  PageRoute,
  TESTIMONIALS,
} from '../data/schoolData';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, options?: { sectionId?: string; stage?: AcademicStageKey }) => void;
  onSelectGalleryItem: (item: {
    src: string;
    alt: string;
    caption: string;
    detail: string;
  }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectGalleryItem,
}) => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const handlePrev = () => {
    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[600px] lg:min-h-[700px] flex items-end bg-scrim overflow-hidden">
        <SmartImage
          src={IMAGES.heroCampus}
          alt="Swami Vivekananda in rust robes standing in a sunlit cloister"
          className="absolute inset-0 w-full h-full object-cover object-[70%_14%] sm:object-[62%_14%] lg:object-[center_14%]"
          loading="eager"
          animateRole="hero"
          isLoaderHero
          fallbackLabel="Swami Vivekananda — Kuruda Campus"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-scrim/85 via-scrim/45 to-scrim/10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-scrim/80 via-scrim/25 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg">
          <div className="max-w-xl lg:max-w-2xl flex flex-col gap-gutter-lg">
            <span data-vsk-hero-label className="font-label text-label-lg uppercase text-ivory">
              Kuruda · Bahanaga · Balasore, Odisha
            </span>
            <h1 data-vsk-hero-headline className="font-display text-display-xl-mobile md:text-display-xl text-ivory text-balance">
              Vivekananda Shikya Kendra shapes minds that feel{' '}
              <em className="italic font-normal">fearless</em>.
            </h1>
            <p data-vsk-hero-sub className="font-body text-body-lg text-ivory max-w-prose text-pretty">
              A school in Kuruda built on Swami Vivekananda’s ideal of education as the manifestation of perfection already in every child.
            </p>
            <div data-vsk-hero-cta className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('admissions', { sectionId: 'top' })}
                className="inline-flex items-center justify-center border border-ivory bg-scrim/60 text-ivory px-gutter-xl py-gutter-md rounded-none uppercase transition-colors duration-state-change ease-state-change hover:bg-ivory hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase">Begin Your Journey</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE PILLARS SECTION */}
      <section id="academics" className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-section-sm">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-label text-label-lg uppercase text-on-surface-muted">
                Our Foundation
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Three Pillars. One way of learning.
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
              From Nursery through Class X under BSE Odisha, every school day balances intellectual clarity, quiet self-discipline, and physical vitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {/* Pillar 01 */}
            <article className="bg-surface border border-hairline p-gutter-xl flex flex-col justify-between gap-gutter-lg rounded-none h-full">
              <header className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-lg uppercase text-on-surface-muted">
                  01 · Academics
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Deep understanding over rote learning
                </h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Guided by the BSE Odisha framework from Nursery to Class X, our teachers nurture careful reading, mathematical reasoning, and scientific curiosity. Small class cohorts allow unhurried dialogue and individual attention. Every learner builds steady fluency in Odia, English, and foundational sciences.
                </p>
              </div>
              <footer className="pt-gutter-md border-t border-hairline">
                <button
                  type="button"
                  onClick={() => onNavigate('academics', { sectionId: 'top' })}
                  className="inline-flex items-center gap-gutter-xs text-charcoal hover:text-on-surface-muted transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="font-label text-label-lg uppercase">Read More →</span>
                </button>
              </footer>
            </article>

            {/* Pillar 02 */}
            <article className="bg-surface border border-hairline p-gutter-xl flex flex-col justify-between gap-gutter-lg rounded-none h-full">
              <header className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-lg uppercase text-on-surface-muted">
                  02 · Character &amp; Values
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Service, humility, and inner strength
                </h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Named in reverence to Swami Vivekananda, VSK places moral courage and quiet service at the centre of school life. Students learn responsibility through daily courtyard stewardship, respectful speech, and community outreach across Bahanaga. Character is practiced in small daily habits, not merely taught from books.
                </p>
              </div>
              <footer className="pt-gutter-md border-t border-hairline">
                <button
                  type="button"
                  onClick={() => onNavigate('about', { sectionId: 'top' })}
                  className="inline-flex items-center gap-gutter-xs text-charcoal hover:text-on-surface-muted transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="font-label text-label-lg uppercase">Read More →</span>
                </button>
              </footer>
            </article>

            {/* Pillar 03 */}
            <article className="bg-surface border border-hairline p-gutter-xl flex flex-col justify-between gap-gutter-lg rounded-none h-full">
              <header className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-lg uppercase text-on-surface-muted">
                  03 · Sports &amp; Wellbeing
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Steady breath, agile body, calm mind
                </h3>
              </header>
              <div>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Every morning begins with pranayama and gentle yoga before lessons commence, anchoring attention for the day ahead. Afternoons open onto our green Kuruda grounds for athletics, kho-kho, kabaddi, and team games. Physical vitality and emotional composure grow side by side.
                </p>
              </div>
              <footer className="pt-gutter-md border-t border-hairline">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('signature-program');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-gutter-xs text-charcoal hover:text-on-surface-muted transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="font-label text-label-lg uppercase">Read More →</span>
                </button>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* 3. PHILOSOPHY SECTION */}
      <section
        id="philosophy"
        className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline"
      >
        <div className="max-w-4xl mx-auto px-gutter-lg lg:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
          <span className="font-label text-label-lg uppercase text-on-surface-muted">
            PHILOSOPHY
          </span>
          <blockquote className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            “Arise, awake, and stop not till the goal is reached.”
          </blockquote>
          <p className="font-label text-label-md uppercase text-on-surface-muted">
            — Swami Vivekananda
          </p>
          <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty mt-gutter-sm">
            Since 1998, these words have shaped every classroom and courtyard conversation at Vivekananda Shikya Kendra. We believe a child does not arrive empty to be filled with facts; rather, education awakens the strength, clarity, and compassion already waiting within.
          </p>
          <div className="pt-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('about', { sectionId: 'top' })}
              className="inline-flex items-center gap-gutter-sm border-b border-charcoal pb-1 text-charcoal hover:text-on-surface-muted hover:border-taupe transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg uppercase">Find Out More →</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. LIFE AT VSK (8 DISTINCT PHOTOS) */}
      <section id="life-at-vsk" className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-section-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg uppercase text-on-surface-muted">
                Campus Rhythm
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Life at VSK
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
              Quiet mornings, sunlit classrooms, and unhurried afternoons across our Kuruda campus.
            </p>
          </div>

          <div data-picture-gallery className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg">
            {LIFE_AT_VSK_GALLERY.map((item) => (
              <figure key={item.caption} data-picture-card className="flex flex-col gap-gutter-sm group">
                <button
                  type="button"
                  onClick={() => onSelectGalleryItem(item)}
                  className="aspect-[3/4] overflow-hidden bg-surface-container block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal"
                  aria-label={`View ${item.caption}`}
                >
                  <SmartImage
                    src={item.src}
                    alt={item.alt}
                    animateRole="gallery"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackLabel={item.caption}
                  />
                </button>
                <figcaption className="font-label text-label-md uppercase text-on-surface-muted">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE FEATURE */}
      <section
        id="signature-program"
        className="py-section-md lg:py-section-lg border-b border-hairline"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 aspect-[4/3] overflow-hidden bg-surface-container">
            <SmartImage
              src={IMAGES.signatureYoga}
              alt="Students practicing morning yoga and quiet meditation beneath courtyard trees"
              animateRole="editorial"
              className="w-full h-full object-cover"
              fallbackLabel="Morning Yoga & Assembly"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg lg:pl-gutter-lg">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Signature Programme
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Morning Assembly, Yoga &amp; Value Education
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Before a single textbook opens at VSK, the entire school gathers in the morning shade for twenty-five minutes of prayer, Sanskrit shlokas, guided pranayama, and reflective storytelling from the life of Swami Vivekananda.
            </p>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              This daily stillness builds remarkable concentration, emotional steadiness, and mutual respect across all classes from Nursery to Class X.
            </p>
            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('academics', { sectionId: 'beyond' })}
                className="inline-flex items-center gap-gutter-sm border-b border-charcoal pb-1 text-charcoal hover:text-on-surface-muted hover:border-taupe transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase">Find Out More →</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS CAROUSEL */}
      <section
        id="about"
        className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline"
      >
        <div className="max-w-4xl mx-auto px-gutter-lg lg:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
          <span className="font-label text-label-lg uppercase text-on-surface-muted">
            Trusted by families in Kuruda, Balasore since 1998
          </span>

          <div className="w-full flex flex-col items-center gap-gutter-lg">
            <div className="flex items-center justify-center gap-1 text-accent" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((starIdx) => (
                <Star
                  key={starIdx}
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance min-h-[112px] flex items-center justify-center">
              {currentTestimonial.quote}
            </blockquote>

            <div className="flex flex-col items-center gap-1">
              <span className="font-body text-body-md font-medium text-on-surface">
                {currentTestimonial.author}
              </span>
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                {currentTestimonial.role}
              </span>
            </div>

            <div className="flex items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex items-center justify-center w-10 h-10 border border-hairline bg-surface text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="font-label text-label-md uppercase text-on-surface-muted tabular-nums">
                0{testimonialIdx + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex items-center justify-center w-10 h-10 border border-hairline bg-surface text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. STATS ROW */}
      <section className="py-section-sm lg:py-section-md border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-xl text-center">
          <div className="flex flex-col gap-gutter-xs py-gutter-md border-r-0 lg:border-r border-hairline">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-on-surface tabular-nums">
              28+
            </span>
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Years of Excellence
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs py-gutter-md border-r-0 lg:border-r border-hairline">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-on-surface tabular-nums">
              640+
            </span>
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Students Enrolled
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs py-gutter-md border-r-0 lg:border-r border-hairline">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-on-surface tabular-nums">
              32
            </span>
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Dedicated Teachers
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs py-gutter-md">
            <span className="font-display text-display-lg-mobile md:text-display-lg text-on-surface tabular-nums">
              98.4%
            </span>
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              BSE Board Pass Rate
            </span>
          </div>
        </div>
      </section>

      {/* 8. CTA BAND ON CREAM */}
      <section
        id="admissions"
        className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline"
      >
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

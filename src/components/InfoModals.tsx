import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import { SCHOOL_NEWS_CIRCULARS } from '../data/schoolData';
import { LegalDocType } from './Footer';
import { SmartImage } from './SmartImage';

interface NewsModalProps {
  open: boolean;
  onClose: () => void;
  onGoToAdmissions: () => void;
}

export const NewsEventsModal: React.FC<NewsModalProps> = ({
  open,
  onClose,
  onGoToAdmissions,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-scrim/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-surface text-on-surface border border-hairline p-gutter-xl rounded-none max-h-[90vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-hairline mb-gutter-lg">
          <div>
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Kuruda Campus Dispatch
            </span>
            <h2 id="news-modal-title" className="font-headline text-headline-md text-on-surface mt-1">
              News, Circulars &amp; Upcoming Events
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close News and Events dialog"
            className="inline-flex items-center justify-center w-10 h-10 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col divide-y divide-hairline border-b border-hairline">
          {SCHOOL_NEWS_CIRCULARS.map((item) => (
            <article key={item.title} className="py-gutter-lg flex flex-col gap-1">
              <div className="flex items-center gap-2 font-label text-label-md uppercase text-on-surface-muted tabular-nums">
                <span>{item.date}</span>
                <span aria-hidden="true">·</span>
                <span>{item.category}</span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-surface">{item.title}</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                {item.summary}
              </p>
            </article>
          ))}
        </div>

        <footer className="flex items-center justify-between gap-gutter-md pt-gutter-lg">
          <span className="font-body text-body-sm text-on-surface-muted">
            Office hours: Mon–Sat, 7:30 AM – 2:00 PM
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToAdmissions();
            }}
            className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-lg py-gutter-sm uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-state-change whitespace-nowrap"
          >
            <span className="font-label text-label-lg uppercase">View Admissions</span>
          </button>
        </footer>
      </div>
    </div>
  );
};

interface LegalModalProps {
  doc: LegalDocType | null;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<
  LegalDocType,
  { title: string; subtitle: string; rows: { label: string; value: string }[] }
> = {
  disclosure: {
    title: 'Mandatory Public Disclosure',
    subtitle: 'Institutional particulars for Vivekananda Shikya Kendra, Kuruda, Balasore.',
    rows: [
      { label: 'Name of School', value: 'Vivekananda Shikya Kendra' },
      { label: 'Affiliation', value: 'Board of Secondary Education (BSE), Odisha' },
      { label: 'UDISE Code', value: '21080204501' },
      { label: 'Trust / Management', value: 'Vivekananda Educational Trust, Kuruda (Est. 1998)' },
      { label: 'Campus Address', value: 'Village Kuruda, Tehsil Bahanaga, Dist. Balasore, Odisha – 756056' },
      { label: 'Medium & Classes', value: 'Odia & English · Nursery through Class X' },
      { label: 'Principal', value: 'Smt. Manorama Mishra (M.A., B.Ed.)' },
    ],
  },
  terms: {
    title: 'Terms & Institutional Guidelines',
    subtitle: 'Guidelines governing website enquiries and campus admissions.',
    rows: [
      {
        label: 'Academic Calendar',
        value: 'All admission dates, examination schedules, and holiday notifications follow BSE Odisha circulars.',
      },
      {
        label: 'Enquiry Submissions',
        value: 'Submitting an online enquiry initiates a callback or campus visit appointment and does not guarantee seat confirmation.',
      },
      {
        label: 'Fee Payments',
        value: 'Official fee receipts are issued exclusively by the school office at Kuruda.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Vivekananda Shikya Kendra handles parent and student contact details.',
    rows: [
      {
        label: 'Data Collection',
        value: 'Names, phone numbers, email addresses, and student class preferences submitted on this site are used solely for admission counselling and school circulars.',
      },
      {
        label: 'Confidentiality',
        value: 'Parent and student information is never sold, shared, or distributed to third-party marketing services.',
      },
      {
        label: 'Contact for Updates',
        value: 'To update or remove your contact record, email office@vskkuruda.edu.in or call +91 6782 245 198.',
      },
    ],
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ doc, onClose }) => {
  useEffect(() => {
    if (!doc) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [doc, onClose]);

  if (!doc) return null;
  const content = LEGAL_CONTENT[doc];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-scrim/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-surface text-on-surface border border-hairline p-gutter-xl rounded-none max-h-[90vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-hairline mb-gutter-lg">
          <div>
            <h2 id="legal-modal-title" className="font-headline text-headline-md text-on-surface">
              {content.title}
            </h2>
            <p className="font-body text-body-sm text-on-surface-muted mt-1">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-10 h-10 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <dl className="divide-y divide-hairline border-t border-b border-hairline">
          {content.rows.map((row) => (
            <div key={row.label} className="py-gutter-md grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              <dt className="font-label text-label-md uppercase text-on-surface-muted">
                {row.label}
              </dt>
              <dd className="sm:col-span-2 font-body text-body-sm text-on-surface tabular-nums">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

interface GalleryLightboxProps {
  item: { src: string; alt: string; caption: string; detail: string } | null;
  onClose: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({ item, onClose }) => {
  const imageFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [item, onClose]);

  useEffect(() => {
    const frame = imageFrameRef.current;
    if (!item || !frame) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const img = frame.querySelector('[data-picture-animate="lightbox"]');
      gsap.fromTo(
        frame,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.07 },
          { scale: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    }, frame);

    return () => ctx.revert();
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-scrim/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-caption"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-surface text-on-surface border border-hairline p-gutter-lg rounded-none">
        <div className="flex items-center justify-between pb-gutter-md border-b border-hairline mb-gutter-md">
          <span id="lightbox-caption" className="font-label text-label-lg uppercase text-on-surface">
            {item.caption}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo view"
            className="inline-flex items-center justify-center w-10 h-10 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div ref={imageFrameRef} className="aspect-[4/3] overflow-hidden bg-surface-container">
          <SmartImage
            src={item.src}
            alt={item.alt}
            animateRole="lightbox"
            className="w-full h-full object-cover"
            fallbackLabel={item.caption}
          />
        </div>
        <p className="font-body text-body-md text-on-surface-muted mt-gutter-md">{item.detail}</p>
      </div>
    </div>
  );
};

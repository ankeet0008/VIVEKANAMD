import React, { useState } from 'react';
import { AcademicStageKey, IMAGES, PageRoute } from '../data/schoolData';
import { SmartImage } from './SmartImage';

export type LegalDocType = 'terms' | 'privacy' | 'disclosure';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: { sectionId?: string; stage?: AcademicStageKey }) => void;
  onOpenNews: () => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenNews,
  onOpenLegal,
}) => {
  const [enquireData, setEnquireData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [enquireSubmitted, setEnquireSubmitted] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleEnquireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnquireSubmitted(true);
    setEnquireData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
  };

  const handleSocialClick = (channel: string) => {
    setSocialNotice(
      `VSK ${channel} updates are shared via our Kuruda office (+91 6782 245 198).`
    );
  };

  return (
    <footer
      id="footer-contact"
      className="bg-surface text-on-surface pt-section-md pb-gutter-xl border-t border-hairline"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-section-sm">
        {/* Footer Top: Logo */}
        <div className="flex items-center gap-gutter-md pb-gutter-lg border-b border-hairline">
          <div className="w-12 h-12 border border-hairline shrink-0 overflow-hidden bg-surface-container">
            <SmartImage
              src={IMAGES.crest}
              alt="Vivekananda Shikya Kendra Crest"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-headline text-headline-md text-on-surface leading-none">
              Vivekananda Shikya Kendra
            </p>
            <p className="font-label text-label-md uppercase text-on-surface-muted mt-1">
              Kuruda · Bahanaga · Balasore · Odisha
            </p>
          </div>
        </div>

        {/* Footer Middle: Enquire Form + Newsletter */}
        <div
          id="enquire"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pb-section-sm border-b border-hairline"
        >
          {/* Left: Short Enquire Form */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Admissions &amp; General Enquiry
            </span>
            <h3 className="font-headline text-headline-md text-on-surface">Enquire</h3>
            <form
              onSubmit={handleEnquireSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md mt-gutter-xs"
            >
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  First Name
                </span>
                <input
                  type="text"
                  required
                  value={enquireData.firstName}
                  onChange={(e) => {
                    setEnquireSubmitted(false);
                    setEnquireData({ ...enquireData, firstName: e.target.value });
                  }}
                  placeholder="Ananya"
                  className="w-full bg-transparent border-0 border-b border-hairline px-0 py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Last Name
                </span>
                <input
                  type="text"
                  required
                  value={enquireData.lastName}
                  onChange={(e) => {
                    setEnquireSubmitted(false);
                    setEnquireData({ ...enquireData, lastName: e.target.value });
                  }}
                  placeholder="Das"
                  className="w-full bg-transparent border-0 border-b border-hairline px-0 py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={enquireData.email}
                  onChange={(e) => {
                    setEnquireSubmitted(false);
                    setEnquireData({ ...enquireData, email: e.target.value });
                  }}
                  placeholder="parent@example.com"
                  className="w-full bg-transparent border-0 border-b border-hairline px-0 py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Phone
                </span>
                <input
                  type="tel"
                  required
                  value={enquireData.phone}
                  onChange={(e) => {
                    setEnquireSubmitted(false);
                    setEnquireData({ ...enquireData, phone: e.target.value });
                  }}
                  placeholder="+91 98610 00000"
                  className="w-full bg-transparent border-0 border-b border-hairline px-0 py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
                />
              </label>
              <label className="sm:col-span-2 flex flex-col gap-1">
                <span className="font-label text-label-md uppercase text-on-surface-muted">
                  Message
                </span>
                <textarea
                  rows={2}
                  value={enquireData.message}
                  onChange={(e) => {
                    setEnquireSubmitted(false);
                    setEnquireData({ ...enquireData, message: e.target.value });
                  }}
                  placeholder="Class of interest and any questions for our office..."
                  className="w-full bg-transparent border-0 border-b border-hairline px-0 py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none resize-none"
                />
              </label>
              <div className="sm:col-span-2 pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-sm rounded-none uppercase transition-colors duration-state-change hover:bg-charcoal hover:text-ivory whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-lg uppercase">Begin Your Journey</span>
                </button>
                {enquireSubmitted && (
                  <span role="status" className="font-body text-body-sm text-on-surface-muted">
                    Thank you. Our admissions desk will call you shortly.
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Right: Newsletter Block */}
          <div className="lg:col-span-5 bg-surface-container p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg uppercase text-on-surface-muted">
                School Dispatch
              </span>
              <h3 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                VSK Notes — straight to your inbox
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Seasonal circulars, academic calendar highlights, and reflections from our teachers in Kuruda.
              </p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-gutter-sm">
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterSubmitted(false);
                  setNewsletterEmail(e.target.value);
                }}
                placeholder="Your email address"
                className="flex-1 bg-surface border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-lg py-gutter-sm uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-state-change shrink-0 whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase">Sign Up</span>
              </button>
            </form>
            {newsletterSubmitted && (
              <p role="status" className="font-body text-body-sm text-on-surface-muted">
                Subscribed to VSK Notes.
              </p>
            )}
          </div>
        </div>

        {/* Footer 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-lg border-b border-hairline">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Signature Programs
            </span>
            <ul className="flex flex-col gap-gutter-xs mt-1 font-body text-body-sm text-on-surface">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('academics-level', { stage: 'preprimary' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  Pre-Primary Foundation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('academics-level', { stage: 'secondary' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  BSE Odisha Secondary (IX–X)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { sectionId: 'signature-program' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  Morning Yoga &amp; Assembly
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('academics', { sectionId: 'beyond' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  Sanskrit &amp; Value Education
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Explore
            </span>
            <ul className="flex flex-col gap-gutter-xs mt-1 font-body text-body-sm text-on-surface">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about', { sectionId: 'top' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('academics', { sectionId: 'top' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  Academics
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admissions', { sectionId: 'top' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  Admissions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { sectionId: 'life-at-vsk' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenNews}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  News &amp; Events
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { sectionId: 'footer-contact' })}
                  className="text-left hover:text-on-surface-muted transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Contact
            </span>
            <div className="flex flex-col gap-gutter-xs mt-1 font-body text-body-sm text-on-surface">
              <a href="mailto:office@vskkuruda.edu.in" className="hover:text-on-surface-muted transition-colors">
                office@vskkuruda.edu.in
              </a>
              <a href="tel:+916782245198" className="tabular-nums hover:text-on-surface-muted transition-colors">
                +91 6782 245 198
              </a>
              <p className="text-on-surface-muted">
                Village Kuruda, Tehsil Bahanaga,
                <br />
                Dist. Balasore, Odisha – 756056
              </p>
              <p className="text-on-surface-muted mt-1">Mon–Sat: 7:30 AM – 2:00 PM</p>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Connect
            </span>
            <div className="flex items-center gap-gutter-md mt-1">
              <button
                type="button"
                aria-label="Facebook"
                onClick={() => handleSocialClick('Facebook')}
                className="w-10 h-10 border border-hairline inline-flex items-center justify-center text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5z" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Instagram"
                onClick={() => handleSocialClick('Instagram')}
                className="w-10 h-10 border border-hairline inline-flex items-center justify-center text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="YouTube"
                onClick={() => handleSocialClick('YouTube')}
                className="w-10 h-10 border border-hairline inline-flex items-center justify-center text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.11V8.89L15.4 12 10 15.11z" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="WhatsApp"
                onClick={() => handleSocialClick('WhatsApp Desk')}
                className="w-10 h-10 border border-hairline inline-flex items-center justify-center text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.87L2 22l5.26-1.38A9.9 9.9 0 1 0 12.04 2zm0 18.08a8.15 8.15 0 0 1-4.15-1.14l-.3-.18-3.12.82.83-3.04-.19-.31a8.18 8.18 0 1 1 6.93 3.85zm4.49-6.13c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.29z" />
                </svg>
              </button>
            </div>
            {socialNotice && (
              <p className="font-body text-body-sm text-on-surface-muted mt-1">{socialNotice}</p>
            )}
          </div>
        </div>

        {/* Footer Bottom Legal Line */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-gutter-md font-body text-body-sm text-on-surface-muted">
          <p className="tabular-nums">
            © 2026 Vivekananda Shikya Kendra. Affiliated to BSE Odisha · UDISE Code: 21080204501
          </p>
          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-on-surface transition-colors"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-on-surface transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclosure')}
              className="hover:text-on-surface transition-colors"
            >
              Mandatory Disclosure
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

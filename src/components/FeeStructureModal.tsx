import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface FeeStructureModalProps {
  open: boolean;
  onClose: () => void;
}

export const FeeStructureModal: React.FC<FeeStructureModalProps> = ({ open, onClose }) => {
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    stage: 'Pre-Primary',
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-scrim/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fee-modal-title"
      aria-describedby="fee-modal-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-surface text-on-surface border border-hairline p-gutter-xl rounded-none max-h-[92vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-hairline mb-gutter-lg">
          <div>
            <h2 id="fee-modal-title" className="font-headline text-headline-md text-on-surface">
              Fee Structure
            </h2>
            <p id="fee-modal-desc" className="font-body text-body-sm text-on-surface-muted mt-1">
              Annual tuition and development fees vary by class level. Leave your details below and our office will send the 2026–27 fee schedule.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Fee Structure dialog"
            className="inline-flex items-center justify-center w-10 h-10 border border-hairline text-charcoal hover:bg-charcoal hover:text-ivory transition-colors duration-state-change shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                First Name
              </span>
              <input
                type="text"
                required
                value={formState.firstName}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState({ ...formState, firstName: e.target.value });
                }}
                placeholder="First name"
                className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Last Name
              </span>
              <input
                type="text"
                required
                value={formState.lastName}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState({ ...formState, lastName: e.target.value });
                }}
                placeholder="Last name"
                className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Email
              </span>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState({ ...formState, email: e.target.value });
                }}
                placeholder="you@example.com"
                className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Phone
              </span>
              <input
                type="tel"
                required
                value={formState.phone}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState({ ...formState, phone: e.target.value });
                }}
                placeholder="+91 98610 00000"
                className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-muted">
              Which class are you interested in?
            </span>
            <select
              required
              value={formState.stage}
              onChange={(e) => {
                setSubmitted(false);
                setFormState({ ...formState, stage: e.target.value });
              }}
              className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
            >
              <option value="Pre-Primary">Pre-Primary (Nursery, LKG, UKG)</option>
              <option value="Primary">Primary (Classes I–V)</option>
              <option value="Middle">Middle (Classes VI–VIII)</option>
              <option value="Secondary">Secondary (Classes IX–X)</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </label>

          <label className="flex items-start gap-gutter-sm pt-gutter-xs cursor-pointer">
            <input
              type="checkbox"
              required
              checked={formState.consent}
              onChange={(e) => {
                setSubmitted(false);
                setFormState({ ...formState, consent: e.target.checked });
              }}
              className="mt-1 border-hairline text-charcoal focus:ring-charcoal rounded-none"
            />
            <span className="font-body text-body-sm text-on-surface-muted">
              I consent to Vivekananda Shikya Kendra contacting me regarding the fee schedule and admission dates.
            </span>
          </label>

          {submitted && (
            <div
              role="status"
              className="bg-surface-container p-gutter-md font-body text-body-sm text-on-surface border border-hairline"
            >
              Thank you. The 2026–27 fee schedule request for {formState.stage} has been recorded; our Kuruda office will share it shortly.
            </div>
          )}

          <footer className="flex justify-end gap-gutter-md pt-gutter-md border-t border-hairline mt-gutter-xs">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-sm rounded-none uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg uppercase">Submit</span>
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};

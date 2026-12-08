import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ADMISSIONS_FAQS, IMAGES } from '../data/schoolData';
import { SmartImage } from '../components/SmartImage';

interface AdmissionsPageProps {
  onOpenFees: () => void;
}

const ADMISSION_STEPS = [
  {
    step: '01 · Enquiry',
    title: 'Submit Enquiry',
    body: 'Complete the form below or visit our Kuruda school office between 8:00 AM and 1:30 PM.',
  },
  {
    step: '02 · Campus Visit',
    title: 'Walk the Campus',
    body: 'Tour classrooms, the library, and our courtyard grounds with a senior faculty member.',
  },
  {
    step: '03 · Application',
    title: 'Submit Documents',
    body: 'Collect and return the admission registration form with birth and transfer records.',
  },
  {
    step: '04 · Interaction',
    title: 'Warm Conversation',
    body: 'An informal, stress-free interaction with the child and parents to understand readiness.',
  },
  {
    step: '05 · Confirmation',
    title: 'Enrolment',
    body: 'Receive your admission letter and complete fee formalities to reserve the seat.',
  },
];

const ELIGIBILITY_ROWS = [
  {
    cls: 'Nursery',
    age: '3+ years',
    req: 'First formal schooling; no prior assessment',
  },
  {
    cls: 'LKG / UKG',
    age: '4+ / 5+ years',
    req: 'Basic conversational readiness',
  },
  {
    cls: 'Class I',
    age: '6+ years',
    req: 'UKG completion or foundational literacy check',
  },
  {
    cls: 'Classes II–VIII',
    age: '7 to 13 years',
    req: 'Transfer Certificate (TC) & previous report card',
  },
  {
    cls: 'Class IX',
    age: '14+ years',
    req: 'Class VIII pass certificate from recognised school',
  },
];

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onOpenFees }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [formState, setFormState] = useState({
    parentName: '',
    childName: '',
    classApplying: 'Nursery',
    phone: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({
      parentName: '',
      childName: '',
      classApplying: 'Nursery',
      phone: '',
      notes: '',
    });
  };

  return (
    <>
      {/* 1. HERO */}
      <section className="relative w-full min-h-[460px] lg:min-h-[520px] flex items-end bg-scrim overflow-hidden">
        <SmartImage
          src={IMAGES.admissionsHero}
          alt="Parents and child walking into the sunlit courtyard of Vivekananda Shikya Kendra"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          animateRole="hero"
          fallbackLabel="Admissions 2026–27"
        />
        <div className="absolute inset-0 bg-scrim/55" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-ivory">
              Admissions 2026–27 · Nursery–IX
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-ivory text-balance">
              Welcoming families into a <em className="italic font-normal">steadfast</em> community.
            </h1>
            <p className="font-body text-body-lg text-ivory max-w-prose text-pretty">
              Admissions for the 2026–27 academic session are open from Nursery through Class IX. Every step is personal, transparent, and unhurried.
            </p>
          </div>
        </div>
      </section>

      {/* 2. NUMBERED ADMISSION PROCESS */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl mb-section-sm">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              How to Apply
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Five Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter-lg">
            {ADMISSION_STEPS.map((item) => (
              <div key={item.step} className="border border-hairline p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-lg uppercase text-on-surface-muted">
                  {item.step}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">{item.title}</h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ELIGIBILITY & AGE CRITERIA TABLE */}
      <section className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Eligibility
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Age &amp; Class Criteria (as of 31 March 2026)
            </h2>
          </div>

          <div className="overflow-x-auto bg-surface border border-hairline">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-hairline bg-surface-elevated">
                  <th className="py-gutter-md px-gutter-lg font-label text-label-md uppercase text-on-surface-muted">
                    Class
                  </th>
                  <th className="py-gutter-md px-gutter-lg font-label text-label-md uppercase text-on-surface-muted">
                    Minimum Age
                  </th>
                  <th className="py-gutter-md px-gutter-lg font-label text-label-md uppercase text-on-surface-muted">
                    Prior Academic Requirement
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline font-body text-body-sm text-on-surface">
                {ELIGIBILITY_ROWS.map((row) => (
                  <tr key={row.cls}>
                    <td className="py-gutter-md px-gutter-lg font-medium">{row.cls}</td>
                    <td className="py-gutter-md px-gutter-lg tabular-nums">{row.age}</td>
                    <td className="py-gutter-md px-gutter-lg text-on-surface-muted">{row.req}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. DOCUMENTS REQUIRED & IMPORTANT DATES */}
      <section className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Checklist
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Documents Required
            </h2>
            <ul className="flex flex-col divide-y divide-hairline border-t border-b border-hairline font-body text-body-md text-on-surface-muted">
              <li className="py-gutter-md">
                Municipal / Panchayat Birth Certificate (copy &amp; original for verification)
              </li>
              <li className="py-gutter-md">
                Transfer Certificate (TC) from previous school (for Class II and above)
              </li>
              <li className="py-gutter-md">Previous academic year’s progress report card</li>
              <li className="py-gutter-md">Four recent passport-size photographs of the student</li>
              <li className="py-gutter-md">Copy of student’s and parent’s Aadhaar card</li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Calendar
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Important Dates (2026–27)
            </h2>
            <div className="flex flex-col divide-y divide-hairline border-t border-b border-hairline">
              <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-on-surface">
                  Registration Forms Open
                </span>
                <span className="font-label text-label-md uppercase text-on-surface-muted tabular-nums">
                  15 January 2026
                </span>
              </div>
              <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-on-surface">
                  Campus Visits &amp; Interactions
                </span>
                <span className="font-label text-label-md uppercase text-on-surface-muted tabular-nums">
                  Feb – March 2026
                </span>
              </div>
              <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-on-surface">
                  First List Confirmation
                </span>
                <span className="font-label text-label-md uppercase text-on-surface-muted tabular-nums">
                  25 March 2026
                </span>
              </div>
              <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-on-surface">
                  New Academic Session Begins
                </span>
                <span className="font-label text-label-md uppercase text-on-surface-muted tabular-nums">
                  02 April 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION */}
      <section className="py-section-md lg:py-section-lg bg-surface-container border-b border-hairline">
        <div className="max-w-4xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              Questions
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-hairline border-t border-b border-hairline bg-surface">
            {ADMISSIONS_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q} className="p-gutter-lg">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-gutter-md text-left font-headline text-headline-sm text-on-surface"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-on-surface-muted shrink-0 transition-transform duration-state-change ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-gutter-md">
                      <p className="font-body text-body-md text-on-surface-muted text-pretty">
                        {faq.a}
                      </p>
                      {idx === 2 && (
                        <button
                          type="button"
                          onClick={onOpenFees}
                          className="mt-gutter-sm inline-flex items-center border-b border-charcoal pb-0.5 font-label text-label-md uppercase text-charcoal hover:text-on-surface-muted transition-colors"
                        >
                          Request 2026–27 Fee Schedule →
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ADMISSION ENQUIRY FORM */}
      <section id="admission-form" className="py-section-md lg:py-section-lg border-b border-hairline">
        <div className="max-w-3xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
            <span className="font-label text-label-lg uppercase text-on-surface-muted">
              2026–27 Registration
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Admission Enquiry Form
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Share your child’s details and our admissions coordinator will schedule a campus visit in Kuruda.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Parent / Guardian Name
              </span>
              <input
                type="text"
                required
                value={formState.parentName}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState({ ...formState, parentName: e.target.value });
                }}
                placeholder="Full name"
                className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Child’s Full Name
              </span>
              <input
                type="text"
                required
                value={formState.childName}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState({ ...formState, childName: e.target.value });
                }}
                placeholder="Student name"
                className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Class Applying For
              </span>
              <select
                required
                value={formState.classApplying}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState({ ...formState, classApplying: e.target.value });
                }}
                className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-charcoal focus:outline-none focus:ring-0 rounded-none"
              >
                <option value="Nursery">Nursery</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="Class I-V">Primary (Classes I–V)</option>
                <option value="Class VI-VIII">Middle (Classes VI–VIII)</option>
                <option value="Class IX">Class IX</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Phone Number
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
            <label className="sm:col-span-2 flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-on-surface-muted">
                Village / Town &amp; Notes
              </span>
              <textarea
                rows={3}
                value={formState.notes}
                onChange={(e) => {
                  setSubmitted(false);
                  setFormState({ ...formState, notes: e.target.value });
                }}
                placeholder="Village/area, transport requirement, or preferred visit day..."
                className="w-full bg-surface-elevated border border-hairline px-gutter-md py-gutter-sm text-body-md text-on-surface placeholder:text-taupe focus:border-charcoal focus:outline-none focus:ring-0 rounded-none resize-none"
              />
            </label>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-gutter-md">
              <button
                type="submit"
                className="inline-flex items-center justify-center border border-charcoal bg-transparent text-charcoal px-gutter-xl py-gutter-md rounded-none uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase">Begin Your Journey</span>
              </button>
              {submitted && (
                <span role="status" className="font-body text-body-sm text-on-surface-muted">
                  Enquiry submitted. We look forward to welcoming you at VSK Kuruda.
                </span>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

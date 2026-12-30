import { useEffect, useState, type FormEvent } from 'react';
import {
  validateRequestForm,
  type RequestFormErrors,
  type RequestFormValues,
} from '../utils/lumora';
import { LogoMark, XIcon } from './Icons';
import { PillButton } from './Primitives';

interface RequestModalProps {
  open: boolean;
  initialProjectNote?: string;
  onClose: () => void;
}

export function RequestModal({
  open,
  initialProjectNote = '',
  onClose,
}: RequestModalProps) {
  const [rendered, setRendered] = useState(open);
  const [entered, setEntered] = useState(false);

  const [values, setValues] = useState<RequestFormValues>({
    name: '',
    email: '',
    project: '',
  });
  const [errors, setErrors] = useState<RequestFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      if (initialProjectNote) {
        setValues((prev) =>
          prev.project ? prev : { ...prev, project: initialProjectNote },
        );
      }
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setEntered(true));
      });
      return () => cancelAnimationFrame(id);
    }

    setEntered(false);
    const timer = window.setTimeout(() => {
      setRendered(false);
      setValues({ name: '', email: '', project: '' });
      setErrors({});
      setSubmitting(false);
      setSubmitted(false);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [open, initialProjectNote]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!rendered) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateRequestForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center bg-[#111111]/30 p-[1rem] backdrop-blur-[16px] sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={onClose}
      style={{
        opacity: entered ? 1 : 0,
        transition: 'opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        className="relative w-full max-w-[32rem] overflow-hidden rounded-[2rem] bg-white p-[1.5rem] shadow-2xl ring-1 ring-[#e6e5e2] sm:p-[2rem]"
        onClick={(e) => e.stopPropagation()}
        style={{
          opacity: entered ? 1 : 0,
          transform: entered
            ? 'translate3d(0, 0, 0)'
            : 'translate3d(0, 28px, 0)',
          transition:
            'opacity 360ms cubic-bezier(0.22, 1, 0.36, 1), transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-[1rem] top-[1rem] grid h-[2.25rem] w-[2.25rem] place-items-center rounded-full bg-[#f1f0ee] text-[0.875rem] text-[#111111]/60 transition-colors hover:bg-[#e3e2df] hover:text-[#111111]"
        >
          <XIcon />
        </button>

        {!submitted ? (
          <>
            <div className="mb-[1.5rem] flex flex-col gap-[0.375rem] pr-[2.5rem]">
              <span className="inline-flex items-center gap-[0.5rem] text-[0.875rem] font-medium text-[#111111]/60">
                <span
                  className="h-[0.375rem] w-[0.375rem] rounded-full bg-[#b15f2c]"
                  aria-hidden="true"
                />
                <span>Start a project</span>
              </span>
              <h2
                id="request-modal-title"
                className="text-[1.5rem] font-semibold tracking-[-0.01em] text-[#111111] sm:text-[1.875rem]"
              >
                Tell us what you&apos;re building.
              </h2>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-[1rem]"
            >
              <label className="flex flex-col gap-[0.375rem]">
                <span className="text-[0.75rem] font-medium uppercase tracking-[0.025em] text-[#111111]/50">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={values.name}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your name"
                  className="w-full rounded-[0.875rem] border border-[#e6e5e2] bg-[#f1f0ee]/50 px-[1rem] py-[0.75rem] text-[0.875rem] text-[#111111] outline-none transition-colors placeholder:text-[#111111]/35 focus:border-[#111111]/30 focus:bg-white"
                />
                {errors.name && (
                  <span className="text-[0.75rem] text-[#b15f2c]">{errors.name}</span>
                )}
              </label>

              <label className="flex flex-col gap-[0.375rem]">
                <span className="text-[0.75rem] font-medium uppercase tracking-[0.025em] text-[#111111]/50">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={values.email}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  className="w-full rounded-[0.875rem] border border-[#e6e5e2] bg-[#f1f0ee]/50 px-[1rem] py-[0.75rem] text-[0.875rem] text-[#111111] outline-none transition-colors placeholder:text-[#111111]/35 focus:border-[#111111]/30 focus:bg-white"
                />
                {errors.email && (
                  <span className="text-[0.75rem] text-[#b15f2c]">{errors.email}</span>
                )}
              </label>

              <label className="flex flex-col gap-[0.375rem]">
                <span className="text-[0.75rem] font-medium uppercase tracking-[0.025em] text-[#111111]/50">
                  Project
                </span>
                <textarea
                  name="project"
                  rows={4}
                  required
                  value={values.project}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, project: e.target.value }));
                    if (errors.project)
                      setErrors((prev) => ({ ...prev, project: undefined }));
                  }}
                  placeholder="A few words about your project, timeline, and budget."
                  className="w-full resize-none rounded-[0.875rem] border border-[#e6e5e2] bg-[#f1f0ee]/50 px-[1rem] py-[0.75rem] text-[0.875rem] text-[#111111] outline-none transition-colors placeholder:text-[#111111]/35 focus:border-[#111111]/30 focus:bg-white"
                />
                {errors.project && (
                  <span className="text-[0.75rem] text-[#b15f2c]">
                    {errors.project}
                  </span>
                )}
              </label>

              <div className="mt-[0.5rem] flex flex-wrap items-center justify-between gap-[1rem]">
                <span className="text-[0.75rem] text-[#111111]/45">
                  We reply within one business day.
                </span>
                <PillButton
                  type="submit"
                  variant="dark"
                  withArrow
                  arrow="up-right"
                  disabled={submitting}
                >
                  {submitting ? 'Sending…' : 'Send request'}
                </PillButton>
              </div>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center gap-[1rem] py-[2rem] text-center">
            <div
              className="grid h-[3.5rem] w-[3.5rem] place-items-center rounded-full bg-[#0a0a0a] text-[1.5rem] text-[#cf8047]"
              aria-hidden="true"
            >
              <LogoMark />
            </div>
            <h2
              id="request-modal-title"
              className="text-[1.5rem] font-semibold text-[#111111]"
            >
              Request received
            </h2>
            <p className="max-w-[32ch] text-[0.875rem] leading-[1.5] text-[#111111]/60">
              Thanks for reaching out — we&apos;ll get back to you within one
              business day.
            </p>
            <div className="mt-[0.5rem]">
              <PillButton variant="dark" onClick={onClose}>
                Close
              </PillButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

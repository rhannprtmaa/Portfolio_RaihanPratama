import { Check, Copy, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type FormEvent, useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SCOPES = [
  'Full-Stack Web App',
  'Cloud & Backend API',
  'Interactive 3D / WebGL',
  'Design System & UI',
];

export function ContactDrawer({ open, onClose }: ContactDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(SCOPES[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and a short project overview.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setScope(SCOPES[0]);
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="contact-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/70"
          onClick={onClose}
        >
          <motion.div
            key="contact-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            className="flex h-[100dvh] w-full max-w-lg flex-col border-l border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 sm:px-6 sm:py-5">
              <div>
                <p className="font-mono text-xs text-[var(--ink-muted)]">Project Inquiry</p>
                <h2
                  id="contact-drawer-title"
                  className="mt-1 font-display text-xl font-bold text-[var(--ink-primary)]"
                >
                  Start a Conversation
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact drawer"
                className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:h-10 sm:w-10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6 sm:py-7">
              <div className="border-b border-[var(--border-hairline)] pb-6">
                <p className="text-xs text-[var(--ink-muted)]">Direct Engineering Desk</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-sm text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--ink-primary)]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--ink-secondary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)] sm:min-h-[36px] sm:px-3 sm:py-1.5 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 text-xs text-[var(--ink-muted)]">
                  {PROFILE.availability} · {PROFILE.location}
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="inquiry-confirmed"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6"
                  >
                    <p className="font-mono text-xs text-[var(--ink-muted)]">Inquiry Received</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink-primary)]">
                      Thank you, {name}.
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      Your message regarding{' '}
                      <span className="font-medium text-[var(--ink-primary)]">{scope}</span> has
                      been recorded. Expect a direct reply at{' '}
                      <span className="font-medium text-[var(--ink-primary)]">{email}</span> within
                      two business days.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] items-center justify-center border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] sm:min-h-[40px] cursor-pointer"
                      >
                        Send Another Note
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex min-h-[44px] items-center justify-center bg-[var(--accent-solid)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 sm:min-h-[40px] cursor-pointer"
                      >
                        Return to Portfolio
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    className="mt-7 space-y-5"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium text-[var(--ink-secondary)]"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Andi Pratama"
                        className="mt-2 min-h-[44px] w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-medium text-[var(--ink-secondary)]"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-2 min-h-[44px] w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                        Engineering Scope
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {SCOPES.map((item) => {
                          const active = scope === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setScope(item)}
                              aria-pressed={active}
                              className={`min-h-[44px] border px-3 py-2 text-left text-xs font-medium transition-colors sm:min-h-[38px] cursor-pointer ${
                                active
                                  ? 'border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-ink)]'
                                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs font-medium text-[var(--ink-secondary)]"
                      >
                        Project Overview &amp; Timeline
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a brief summary of your product, technical stack, and desired launch window."
                        className="mt-2 w-full resize-none border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:outline-none sm:text-sm"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--ink-primary)]"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center bg-[var(--accent-solid)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-ink)] uppercase tracking-[0.14em] transition-opacity hover:opacity-90 sm:min-h-[44px] cursor-pointer"
                    >
                      Send Inquiry
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

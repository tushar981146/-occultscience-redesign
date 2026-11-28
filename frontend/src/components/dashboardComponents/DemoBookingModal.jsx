import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { COURSES } from '../../data/dashboard/Dashborad.js';

export function DemoBookingModal({ isOpen, initialCourse, onClose }) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState(initialCourse || COURSES[0].title);
  const [slot, setSlot] = useState('Sunday · 11:00 AM IST');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setCourse(initialCourse || COURSES[0].title);
    }
  }, [isOpen, initialCourse]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface border border-outline-variant/30 dark:border-accent-gold/25 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="text-label-sm uppercase tracking-wider text-primary dark:text-accent-gold">
              Live Interactive Session
            </span>
            <h2
              id="demo-modal-title"
              className="text-headline-md text-on-surface dark:text-inverse-on-surface mt-1"
            >
              Reserve Your Demo Seat
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close demo registration modal"
            className="p-2 rounded-lg border border-outline-variant/40 dark:border-accent-gold/20 text-on-surface-variant dark:text-inverse-on-surface hover:bg-primary/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2
              className="w-12 h-12 text-primary dark:text-accent-gold mx-auto"
              aria-hidden="true"
            />
            <h3 className="text-headline-sm text-on-surface dark:text-inverse-on-surface">
              Demo Seat Confirmed
            </h3>
            <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 max-w-sm mx-auto">
              Thank you, <strong>{name}</strong>. Your seat for the{' '}
              <strong>{course}</strong> live demo ({slot}) is reserved. Joining
              link details have been prepared for +91 {mobile}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-6 py-2.5 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="demo-name"
                className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="demo-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full h-11 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="demo-mobile"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Mobile (+91)
                </label>
                <input
                  id="demo-mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  placeholder="10-digit number"
                  className="w-full h-11 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md tabular-nums"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="demo-email"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="demo-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="demo-course"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Course Interest
                </label>
                <select
                  id="demo-course"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-sm"
                >
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-slot"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Preferred Session
                </label>
                <select
                  id="demo-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-sm"
                >
                  <option value="Sunday · 11:00 AM IST">Sunday · 11:00 AM IST</option>
                  <option value="Wednesday · 7:30 PM IST">Wednesday · 7:30 PM IST</option>
                  <option value="Saturday · 5:00 PM IST">Saturday · 5:00 PM IST</option>
                </select>
              </div>
            </div>

            {error && (
              <p className="text-body-sm text-error dark:text-tertiary-fixed-dim">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full h-12 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg hover:bg-primary-container dark:hover:bg-secondary-fixed-dim transition-colors"
            >
              Confirm Live Demo Registration
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

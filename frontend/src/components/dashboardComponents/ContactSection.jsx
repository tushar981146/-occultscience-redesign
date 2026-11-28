import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { COURSES } from '../../data/dashboard/Dashborad.js';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState(COURSES[0].title);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || digits.length !== 10 || !email.includes('@')) {
      setError('Please enter your name, a 10-digit mobile number, and a valid email.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section className="w-full py-12 lg:py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
              Admissions &amp; Counseling
            </span>
            <h1 className="text-headline-lg text-on-surface dark:text-inverse-on-surface">
              Connect with Our{' '}
              <span className="italic text-primary dark:text-accent-gold">
                Academic Desk
              </span>
            </h1>
            <p className="text-body-lg text-on-surface-variant dark:text-inverse-on-surface/80">
              Speak with an academic counselor regarding upcoming live batches,
              syllabus structure, or campus visits in New Delhi.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 flex items-start gap-4">
              <MapPin
                className="w-5 h-5 text-primary dark:text-accent-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-label-lg text-on-surface dark:text-inverse-on-surface">
                  New Delhi Campus
                </div>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 mt-0.5">
                  Kirti Nagar, New Delhi — 110015, India
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 flex items-start gap-4">
              <Phone
                className="w-5 h-5 text-primary dark:text-accent-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-label-lg text-on-surface dark:text-inverse-on-surface">
                  Admissions Helpline
                </div>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 mt-0.5 tabular-nums">
                  +91 96724 36436 (Mon – Sun · 9:30 AM – 8:00 PM IST)
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 flex items-start gap-4">
              <Mail
                className="w-5 h-5 text-primary dark:text-accent-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-label-lg text-on-surface dark:text-inverse-on-surface">
                  Official Email
                </div>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 mt-0.5">
                  contact@occultscience.in
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 shadow-lg">
          {sent ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2
                className="w-12 h-12 text-primary dark:text-accent-gold mx-auto"
                aria-hidden="true"
              />
              <h2 className="text-headline-md text-on-surface dark:text-inverse-on-surface">
                Inquiry Received
              </h2>
              <p className="text-body-md text-on-surface-variant dark:text-inverse-on-surface/80 max-w-md mx-auto">
                Thank you, <strong>{name}</strong>. Our senior counselor will reach
                out to +91 {phone} with details for the <strong>{course}</strong>{' '}
                program.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setPhone('');
                  setEmail('');
                  setMessage('');
                }}
                className="px-6 py-2.5 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-headline-md text-on-surface dark:text-inverse-on-surface">
                Request Course Counseling
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                  >
                    Mobile Number (+91)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="10-digit number"
                    className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md tabular-nums"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-12 px-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-course"
                    className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                  >
                    Program of Interest
                  </label>
                  <select
                    id="contact-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full h-12 px-3 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md"
                  >
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                >
                  Questions or Preferred Batch Timing
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your learning goals or questions..."
                  className="w-full p-4 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md resize-y"
                />
              </div>

              {error && (
                <p className="text-body-sm text-error dark:text-tertiary-fixed-dim">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="px-6 h-12 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg hover:bg-primary-container dark:hover:bg-secondary-fixed-dim transition-colors"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

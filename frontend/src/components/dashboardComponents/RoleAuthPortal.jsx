import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Shield,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthstore';

export function RoleAuthPortal({ session, standalone = false }) {
  const [role, setRole] = useState('student');

  const { login, isLoggingUp } = useAuthStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');

  const switchRole = (nextRole) => {
    setRole(nextRole);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const identity = email.trim();
      await login(role, identity, password);
      navigate(`/${role}`);
    } catch (loginError) {
      setError(loginError.message);
    }
  };

  return (
    <section
      className={`w-full ${standalone ? 'py-10 lg:py-16' : 'py-16 lg:py-24'} px-4 sm:px-6 lg:px-12`}
      id="portal"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
            Unified Institutional Portal
          </span>
          <h2 className="text-headline-lg text-on-surface dark:text-inverse-on-surface">
            Role-Based{' '}
            <span className="italic text-primary dark:text-accent-gold">
              Authentication
            </span>
          </h2>
          <p className="text-body-lg text-on-surface-variant dark:text-inverse-on-surface/85 leading-relaxed">
            Access your live batches, recorded lectures, syllabus PDFs, or
            institutional management tools. Select your role to contextualize
            your session.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-label-sm text-on-surface-variant dark:text-accent-gold">
            <span>Student: Email &amp; Password</span>
            <span aria-hidden="true">·</span>
            <span>Educator: Email &amp; Password</span>
            <span aria-hidden="true">·</span>
            <span>Admin: Email &amp; Password</span>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          {session ? (
            <div className="w-full max-w-[480px] p-6 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/30 dark:border-accent-gold/20 shadow-xl space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-label-sm uppercase tracking-wider text-primary dark:text-accent-gold">
                    Authenticated · {session.role}
                  </span>
                  <h3 className="font-headline-sm text-xl font-semibold text-on-surface dark:text-inverse-on-surface mt-1">
                    {session.displayName}
                  </h3>
                  <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75 tabular-nums">
                    {session.identifier}
                  </p>
                </div>
              </div>

              {error && (
                <p className="text-body-sm text-error dark:text-tertiary-fixed-dim">
                  {error}
                </p>
              )}

              {session.role === 'student' && (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian space-y-1.5">
                    <div className="flex items-center gap-2 text-label-lg text-primary dark:text-accent-gold">
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>Next Live Class · Vedic Astrology</span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 tabular-nums">
                      Tonight, 8:00 PM IST · Module 4: Vimshottari Dasha
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian space-y-1.5">
                    <div className="flex items-center gap-2 text-label-lg text-on-surface dark:text-inverse-on-surface">
                      <BookOpen
                        className="w-4 h-4 text-primary dark:text-accent-gold"
                        aria-hidden="true"
                      />
                      <span>Enrolled Programs (2 Active)</span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 tabular-nums">
                      Jyotish Acharya (68% complete) · Vastu Shastra Diploma (100% Certified)
                    </p>
                  </div>
                </div>
              )}

              {session.role === 'educator' && (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian space-y-1.5">
                    <div className="flex items-center gap-2 text-label-lg text-primary dark:text-accent-gold">
                      <Users className="w-4 h-4" aria-hidden="true" />
                      <span>Assigned Live Batch · Vastu-Dec-A</span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 tabular-nums">
                      14 Enrolled Scholars · Attendance 96% · Tomorrow 7:30 PM IST
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian space-y-1.5">
                    <div className="flex items-center gap-2 text-label-lg text-on-surface dark:text-inverse-on-surface">
                      <FileText
                        className="w-4 h-4 text-primary dark:text-accent-gold"
                        aria-hidden="true"
                      />
                      <span>Pending Case Study Reviews</span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 tabular-nums">
                      5 Floor Plan Audits awaiting educator remarks
                    </p>
                  </div>
                </div>
              )}

              {session.role === 'admin' && (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian space-y-1.5">
                    <div className="flex items-center gap-2 text-label-lg text-primary dark:text-accent-gold">
                      <Shield className="w-4 h-4" aria-hidden="true" />
                      <span>21st Convocation &amp; Admissions Ledger</span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 tabular-nums">
                      142 New Demo Registrations · 8 Upcoming December Batches Active
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian space-y-1.5">
                    <div className="flex items-center gap-2 text-label-lg text-on-surface dark:text-inverse-on-surface">
                      <CheckCircle2
                        className="w-4 h-4 text-primary dark:text-accent-gold"
                        aria-hidden="true"
                      />
                      <span>Certificate Verification Queue</span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 tabular-nums">
                      28 Govt. Regd. Diplomas signed and ready for dispatch
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="w-full max-w-[440px] p-6 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/30 dark:border-accent-gold/15 shadow-xl">
              <div
                className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-surface-cream dark:bg-surface-obsidian mb-6"
                role="tablist"
                aria-label="Portal Authentication Role"
              >
                {['student', 'educator', 'admin'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={role === r}
                    onClick={() => switchRole(r)}
                    className={`py-2.5 rounded-lg text-label-lg capitalize transition-all whitespace-nowrap ${
                      role === r
                        ? 'bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian shadow-sm'
                        : 'text-on-surface-variant dark:text-inverse-on-surface/75 hover:text-on-surface dark:hover:text-inverse-on-surface'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="portal-email"
                    className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="portal-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={`${role}@occultscience.in`}
                    className="w-full px-4 h-12 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md text-on-surface dark:text-inverse-on-surface"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="portal-password"
                    className="block text-label-sm text-on-surface-variant dark:text-inverse-on-surface/85 mb-1.5"
                  >
                    Password
                  </label>
                  <input
                    id="portal-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 h-12 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/35 dark:border-accent-gold/15 outline-none text-body-md text-on-surface dark:text-inverse-on-surface"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoggingUp}
                  className="w-full h-12 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg hover:bg-primary-container dark:hover:bg-secondary-fixed-dim transition-colors"
                >
                  Sign In
                </button>
              </form>

              {error && (
                <p className="mt-3 text-body-sm text-error dark:text-tertiary-fixed-dim">
                  {error}
                </p>
              )}

            </div>
          )}
        </div>
      </div>
    </section>
  );
}

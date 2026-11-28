import { useState } from 'react';
import { CheckCircle2, Moon, ShieldCheck, Sun } from 'lucide-react';
import { COURSES, INSTITUTE_IMAGES } from '../../data/dashboard/Dashborad.js';
import { ResilientImage } from './ResilientImage.jsx';

export function HeroSection({
  isDark,
  onToggleTheme,
  onNavigate,
  onOpenDemoModal,
  onSelectCourse,
}) {
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    const cleaned = mobile.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setErrorMsg('');
    setOtpSent(true);
    setOtpVerified(false);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpInput.trim().length !== 6) {
      setErrorMsg('Enter the 6-digit verification code (demo code: 482910).');
      return;
    }
    setErrorMsg('');
    setOtpVerified(true);
  };

  return (
    <section className="relative w-full overflow-hidden py-10 lg:py-16 px-4 sm:px-6 lg:px-12">
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-primary/10 dark:bg-accent-gold/10 rounded-full blur-3xl -z-10 pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-primary/10 dark:bg-accent-gold/15 text-primary dark:text-accent-gold text-label-sm">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Regd. Under Govt. of NCT of Delhi</span>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-gold/70 bg-accent-gold/15 dark:bg-accent-gold/20 hover:bg-accent-gold/30 text-primary dark:text-accent-gold text-label-sm font-semibold shadow-sm transition-all whitespace-nowrap shrink-0"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
            </button>
          </div>

          <h1 className="text-display-lg text-on-surface dark:text-inverse-on-surface">
            21st Grand{' '}
            <span className="italic text-primary dark:text-accent-gold">
              Convocation
            </span>
          </h1>

          <p className="text-body-lg text-on-surface-variant dark:text-inverse-on-surface/85 max-w-2xl leading-relaxed">
            Guided by{' '}
            <strong className="text-on-surface dark:text-inverse-on-surface font-semibold">
              Gurudev Shrie Kashyap
            </strong>{' '}
            — our graduates honoured on one stage, bridging ancient Vedic wisdom
            with contemporary academic rigor for over 22 years.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="px-6 py-3.5 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg shadow-md hover:bg-primary-container dark:hover:bg-secondary-fixed-dim transition-all whitespace-nowrap shrink-0"
            >
              Explore Courses
            </button>
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="px-6 py-3.5 rounded-lg bg-surface-container-lowest dark:bg-inverse-surface text-primary dark:text-accent-gold text-label-lg border border-outline-variant/40 dark:border-accent-gold/25 shadow-sm hover:shadow-md transition-all whitespace-nowrap shrink-0"
            >
              Book Demo
            </button>
          </div>

          {/* Quick +91 Mobile OTP Course Details Card */}
          <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/30 dark:border-accent-gold/15 shadow-lg max-w-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-label-sm uppercase tracking-wider text-primary dark:text-accent-gold">
                Quick Course Access
              </span>
              <span className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75">
                6-digit OTP verification
              </span>
            </div>

            {!otpVerified ? (
              <>
                <form
                  onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  {!otpSent ? (
                    <div className="flex-1 flex items-center gap-2 px-4 h-12 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/40 dark:border-accent-gold/20 text-on-surface dark:text-inverse-on-surface">
                      <span className="text-label-lg text-primary dark:text-accent-gold shrink-0 tabular-nums">
                        +91
                      </span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter 10-digit mobile number"
                        aria-label="10-digit Indian mobile number"
                        className="w-full bg-transparent outline-none text-body-md text-on-surface dark:text-inverse-on-surface placeholder:text-on-surface-variant/60 dark:placeholder:text-inverse-on-surface/50 tabular-nums"
                        required
                      />
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center gap-2 px-4 h-12 rounded-lg bg-surface-cream dark:bg-surface-obsidian border border-outline-variant/40 dark:border-accent-gold/20">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter 6-digit OTP (e.g. 482910)"
                        aria-label="6-digit OTP code"
                        className="w-full bg-transparent outline-none text-body-md text-on-surface dark:text-inverse-on-surface placeholder:text-on-surface-variant/60 dark:placeholder:text-inverse-on-surface/50 tabular-nums tracking-widest"
                        required
                      />
                    </div>
                  )}
                  <button
                    type="submit"
                    className="px-6 h-12 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg hover:bg-primary-container dark:hover:bg-secondary-fixed-dim transition-colors shrink-0 whitespace-nowrap"
                  >
                    {otpSent ? 'Verify OTP' : 'Get Course Details'}
                  </button>
                </form>

                {errorMsg && (
                  <p className="mt-2.5 text-body-sm text-error dark:text-tertiary-fixed-dim">
                    {errorMsg}
                  </p>
                )}

                {otpSent && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-body-sm text-primary dark:text-accent-gold">
                    <span>
                      OTP sent to +91 {mobile}. Demo verification code:{' '}
                      <strong className="tabular-nums">482910</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtpInput('');
                        setErrorMsg('');
                      }}
                      className="underline text-xs"
                    >
                      Change number
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-primary dark:text-accent-gold text-body-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Verified +91 {mobile} — Select a prospectus below to view full
                    curriculum &amp; batch dates:
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {COURSES.slice(0, 4).map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="px-3 py-1.5 rounded-lg bg-primary/10 dark:bg-accent-gold/15 text-primary dark:text-accent-gold text-label-sm hover:bg-primary/20 dark:hover:bg-accent-gold/25 transition-colors"
                    >
                      {course.shortTitle} Syllabus →
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Visual Mosaic */}
        <div className="lg:col-span-5 relative">
          <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
            <div className="col-span-12 rounded-2xl overflow-hidden shadow-xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/20 dark:border-accent-gold/15">
              <ResilientImage
                src={INSTITUTE_IMAGES.heroMain}
                alt="Guided by Gurudev Shrie Kashyap at the 21st Convocation"
                className="w-full h-60 sm:h-72 lg:h-80 object-cover"
                fallbackLabel="21st Grand Convocation — Gurudev Shrie Kashyap"
              />
            </div>
            <div className="col-span-7 sm:col-span-8 -mt-10 sm:-mt-12 ml-2 sm:ml-4 rounded-2xl overflow-hidden shadow-xl bg-surface-container-lowest dark:bg-inverse-surface border-2 border-surface-cream dark:border-surface-obsidian z-10">
              <ResilientImage
                src={INSTITUTE_IMAGES.heroStage}
                alt="21st Grand Convocation Stage"
                className="w-full h-36 sm:h-44 object-cover"
                fallbackLabel="21st Grand Convocation Stage"
              />
            </div>
            <div className="col-span-5 sm:col-span-4 p-3 sm:p-4 rounded-2xl bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian shadow-lg">
              <div className="font-headline-md text-xl sm:text-headline-md tabular-nums">
                01 / 06
              </div>
              <div className="text-label-sm opacity-90 mt-1">
                21st Convocation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

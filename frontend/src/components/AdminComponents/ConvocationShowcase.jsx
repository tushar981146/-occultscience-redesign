import { useState } from 'react';
import { INSTITUTIONAL_ASSETS } from '../../data/admin/governanceData.js';

export function ConvocationShowcase() {
  const [stageError, setStageError] = useState(false);
  const [auditoriumError, setAuditoriumError] = useState(false);

  return (
    <section className="mb-8" aria-label="Convocation and Institutional Ceremonial Highlights">
      <div className="bg-surface-obsidian text-inverse-on-surface rounded-xl p-6 md:p-10 relative overflow-hidden shadow-xl border border-accent-gold/25">
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center justify-center pr-6"
        >
          <svg
            className="text-accent-gold stroke-current"
            fill="none"
            height="420"
            viewBox="0 0 200 200"
            width="420"
          >
            <circle cx="100" cy="100" r="90" strokeWidth="1.5" />
            <polygon points="100,15 175,145 25,145" strokeWidth="1.2" />
            <polygon points="100,185 25,55 175,55" strokeWidth="1.2" />
            <circle cx="100" cy="100" r="45" strokeWidth="1" />
            <circle cx="100" cy="100" fill="currentColor" r="8" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 lg:gap-10">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-[#241E13] border border-accent-gold/35 text-accent-gold text-xs uppercase tracking-wider font-semibold">
                Convocation &amp; Honorary Degrees Hub
              </span>
              <span className="text-inverse-on-surface/70 text-xs font-semibold">
                • Central Auditorium New Delhi Archive
              </span>
            </div>

            <h2 className="text-3xl sm:text-[42px] sm:leading-[50px] font-semibold text-inverse-on-surface tracking-tight">
              21st Grand{' '}
              <span className="font-display-serif italic text-accent-gold">Convocation</span> &amp;
              ISO Accreditation
            </h2>

            <p className="text-base text-inverse-on-surface/80 mt-3 max-w-xl leading-relaxed">
              Guided by <strong className="text-inverse-on-surface">Gurudev Shrie Kashyap</strong>{' '}
              — our graduates honoured on one stage, bridging ancient Vedic wisdom with
              contemporary academic rigor for over 22 years.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 pt-2">
              <div className="bg-[#1C1810] rounded-lg p-4 border border-accent-gold/25">
                <span className="text-xs font-semibold text-accent-gold block uppercase tracking-wide">
                  21st Convocation
                </span>
                <span className="text-xl font-semibold text-inverse-on-surface tabular-nums block mt-0.5">
                  428 Laureates
                </span>
                <span className="text-sm text-inverse-on-surface/65 block mt-1">
                  Archived &amp; Issued
                </span>
              </div>

              <div className="bg-[#1C1810] rounded-lg p-4 border border-accent-gold/25">
                <span className="text-xs font-semibold text-accent-gold block uppercase tracking-wide">
                  22nd Upcoming
                </span>
                <span className="text-xl font-semibold text-inverse-on-surface tabular-nums block mt-0.5">
                  184 Pending
                </span>
                <span className="text-sm text-inverse-on-surface/65 block mt-1">
                  Delhi Vigyan Bhawan
                </span>
              </div>

              <div className="bg-[#1C1810] rounded-lg p-4 border border-accent-gold/25 col-span-2 sm:col-span-1">
                <span className="text-xs font-semibold text-accent-gold block uppercase tracking-wide">
                  Gold Medalists
                </span>
                <span className="text-xl font-semibold text-inverse-on-surface tabular-nums block mt-0.5">
                  14 Awardees
                </span>
                <span className="text-sm text-inverse-on-surface/65 block mt-1">
                  Jyotish Martand
                </span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-96 flex flex-col gap-3 shrink-0">
            <div className="relative rounded-xl overflow-hidden shadow-lg group bg-[#1C1810] border border-accent-gold/30">
              {!stageError ? (
                <img
                  src={INSTITUTIONAL_ASSETS.stagePhotoUrl}
                  alt="Grand formal convocation stage ceremony at All India Institute of Occult Science"
                  onError={() => setStageError(true)}
                  className="w-full h-44 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-44 bg-gradient-to-br from-[#272013] via-[#17130C] to-[#231B0E] flex flex-col items-center justify-center p-4 text-center">
                  <span className="material-symbols-outlined text-accent-gold text-3xl mb-2">
                    auto_awesome
                  </span>
                  <span className="text-sm font-semibold text-accent-gold">
                    21st Grand Convocation — Gurudev Shrie Kashyap
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-obsidian/90 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                <span className="text-xs text-accent-gold font-semibold">
                  Stage Conferment • 21st Convocation Day
                </span>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-lg group bg-[#1C1810] border border-accent-gold/30">
              {!auditoriumError ? (
                <img
                  src={INSTITUTIONAL_ASSETS.auditoriumPhotoUrl}
                  alt="Filled auditorium hall of students and scholars during academic convocation session in New Delhi"
                  onError={() => setAuditoriumError(true)}
                  className="w-full h-28 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-28 bg-gradient-to-br from-[#272013] via-[#17130C] to-[#231B0E] flex flex-col items-center justify-center p-3 text-center">
                  <span className="material-symbols-outlined text-accent-gold text-2xl mb-1">
                    auto_awesome
                  </span>
                  <span className="text-xs font-semibold text-accent-gold">
                    21st Grand Convocation Stage
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-surface-obsidian/90 via-transparent to-transparent flex items-end p-3 pointer-events-none">
                <span className="text-xs text-inverse-on-surface/90 font-semibold">
                  1,200+ Attendees &amp; Faculty Delegates
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

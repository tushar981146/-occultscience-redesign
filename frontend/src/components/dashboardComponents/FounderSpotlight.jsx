import { CheckCircle2 } from 'lucide-react';
import { INSTITUTE_IMAGES } from '../../data/dashboard/Dashborad.js';
import { ResilientImage } from './ResilientImage.jsx';

const PILLARS = [
  'Govt-Registered',
  '100% Placement',
  '21 Yrs Research',
  'Lifetime Support',
];

export function FounderSpotlight() {
  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
            Why Choose Us &amp; Founder Spotlight
          </span>
          <h2 className="text-headline-lg text-on-surface dark:text-inverse-on-surface">
            Why We Are the{' '}
            <span className="italic text-primary dark:text-accent-gold">
              Best Institute
            </span>
          </h2>
          <p className="text-body-lg text-on-surface-variant dark:text-inverse-on-surface/80">
            Two decades of research, live mentorship, and a community that
            celebrates every graduate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 shadow-lg flex flex-col">
            <ResilientImage
              src={INSTITUTE_IMAGES.founderPortrait}
              alt="Gurudev Shrie Kashyap - Chairman & Founder"
              className="w-full h-72 object-cover"
              fallbackLabel="Gurudev Shrie Kashyap — Chairman & Founder"
            />
            <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-label-sm uppercase tracking-wider text-primary dark:text-accent-gold block">
                  Chairman &amp; Founder
                </span>
                <h3 className="text-headline-md text-on-surface dark:text-inverse-on-surface">
                  Gurudev Shrie Kashyap
                </h3>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 leading-relaxed">
                  A leading Astrologer with satisfied clients and students across
                  the globe. His journey began with self-realisation, dedicated to
                  helping everyone uncover the hidden truth.
                </p>
              </div>
              <blockquote className="p-4 rounded-xl bg-surface-cream dark:bg-surface-obsidian text-body-sm italic text-on-surface dark:text-inverse-on-surface border border-outline-variant/25 dark:border-accent-gold/15">
                "ज्ञान से बड़ा कोई दान नहीं, और गुरु से बड़ा कोई दानी नहीं।"
                <span className="block mt-1.5 not-italic text-on-surface-variant dark:text-inverse-on-surface/75">
                  (There is no donation greater than knowledge, and no donor
                  greater than a Guru.)
                </span>
              </blockquote>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-md bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 flex flex-col">
              <ResilientImage
                src={INSTITUTE_IMAGES.convocationStage}
                alt="Convocation Stage with Chief Delegates"
                className="w-full h-52 object-cover"
                fallbackLabel="Convocation with Chief Delegates"
              />
              <div className="p-5 flex-1">
                <h3 className="text-headline-sm text-on-surface dark:text-inverse-on-surface">
                  Convocation with Chief Delegates
                </h3>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75 mt-1.5">
                  Celebrating every graduate on a grand national stage.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 flex flex-col">
              <ResilientImage
                src={INSTITUTE_IMAGES.felicitationCeremony}
                alt="Felicitation Ceremony"
                className="w-full h-52 object-cover"
                fallbackLabel="Internationally Recognized"
              />
              <div className="p-5 flex-1">
                <h3 className="text-headline-sm text-on-surface dark:text-inverse-on-surface">
                  Internationally Recognized
                </h3>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75 mt-1.5">
                  Small batches of 10–15 students with 100% placement support.
                </p>
              </div>
            </div>

            <div className="sm:col-span-2 p-6 rounded-2xl bg-surface-container-low dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 shadow-sm flex items-center">
              <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 text-body-sm text-on-surface dark:text-inverse-on-surface font-medium">
                {PILLARS.map((pillar) => (
                  <div key={pillar} className="flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-primary dark:text-accent-gold shrink-0"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

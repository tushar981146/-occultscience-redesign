import { FounderSpotlight } from './FounderSpotlight.jsx';
import { StatsAndNewsStrip } from './StatsAndNewsStrip.jsx';

const MILESTONES = [
  {
    year: '2004',
    title: 'Foundation in New Delhi',
    detail:
      'Established by Gurudev Shrie Kashyap to bring structured academic rigor to classical Vedic sciences.',
  },
  {
    year: '2012',
    title: 'Govt. of NCT of Delhi Registration',
    detail:
      'Formalized standardized curricula, proctored examinations, and recognized diploma certification.',
  },
  {
    year: '2020',
    title: 'Global Live Online Campus',
    detail:
      'Expanded interactive small-batch live instruction across 40+ countries while retaining personal mentorship.',
  },
  {
    year: '2026',
    title: '21st Grand Convocation',
    detail:
      'Surpassed 97,000+ alumni worldwide with 10,374+ live classes and 21+ dedicated senior educators.',
  },
];

export function AboutSection() {
  return (
    <div className="w-full">
      <section className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
              Our Heritage · Since 2004
            </span>
            <h1 className="text-display-lg text-on-surface dark:text-inverse-on-surface">
              22+ Years of{' '}
              <span className="italic text-primary dark:text-accent-gold">
                Vedic Academic Excellence
              </span>
            </h1>
            <p className="text-body-lg text-on-surface-variant dark:text-inverse-on-surface/85 leading-relaxed">
              The All India Institute of Occult Science (Regd. Under Govt. of
              NCT of Delhi) unites traditional Shastra lineage with verifiable
              case-study training, small batches of 10–15 learners, and lifelong
              practitioner support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((m) => (
              <div
                key={m.year}
                className="p-6 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 space-y-2 shadow-sm"
              >
                <div className="text-headline-md text-primary dark:text-accent-gold tabular-nums">
                  {m.year}
                </div>
                <h2 className="text-headline-sm text-on-surface dark:text-inverse-on-surface">
                  {m.title}
                </h2>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 leading-relaxed">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsAndNewsStrip />
      <FounderSpotlight />
    </div>
  );
}

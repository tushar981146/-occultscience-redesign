import { INSTITUTE_STATS, NEWS_CHANNELS } from '../../data/dashboard/Dashborad.js';

export function StatsAndNewsStrip() {
  return (
    <section className="w-full py-10 px-4 sm:px-6 lg:px-12 bg-surface-container-low dark:bg-inverse-surface/60 border-y border-primary/10 dark:border-accent-gold/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 text-center lg:text-left">
          {INSTITUTE_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-4 sm:p-5 rounded-xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/10 shadow-sm ${
                idx === INSTITUTE_STATS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="text-2xl sm:text-headline-lg font-semibold text-primary dark:text-accent-gold tabular-nums">
                {stat.value}
              </div>
              <div className="text-label-lg text-on-surface dark:text-inverse-on-surface mt-1">
                {stat.label}
              </div>
              <div className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant/30 dark:border-accent-gold/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <span className="text-label-sm uppercase tracking-widest text-on-surface-variant dark:text-accent-gold">
            We are Featured in Top News Channels
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-label-lg text-on-surface-variant/90 dark:text-inverse-on-surface/80">
            {NEWS_CHANNELS.map((channel) => (
              <span key={channel} className="whitespace-nowrap">
                {channel}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

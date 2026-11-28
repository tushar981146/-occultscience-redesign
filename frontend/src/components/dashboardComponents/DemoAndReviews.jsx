import { Radio, Star } from 'lucide-react';
import { REVIEWS } from '../../data/dashboard/Dashborad.js';

export function DemoAndReviews({ onReserveSeat }) {
  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-12" id="live-demo">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="p-8 sm:p-12 rounded-3xl bg-primary dark:bg-inverse-surface text-on-primary dark:text-inverse-on-surface border border-primary/20 dark:border-accent-gold/25 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-label-sm uppercase tracking-widest text-on-primary/90 dark:text-accent-gold">
              <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Live Interactive Session</span>
            </div>
            <h2 className="text-headline-lg">
              Special Live Demo Class — Limited Seats
            </h2>
            <p className="text-body-lg opacity-90">
              Want to become a Certified Professional Occult Expert? Experience
              our structured teaching style live with our Head Faculty.
            </p>
          </div>
          <button
            type="button"
            onClick={onReserveSeat}
            className="px-8 py-4 rounded-xl bg-surface-container-lowest dark:bg-accent-gold text-primary dark:text-surface-obsidian text-label-lg font-semibold shadow-lg hover:scale-[1.02] transition-transform shrink-0 whitespace-nowrap"
          >
            Reserve Seat
          </button>
        </div>

        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
                Our Testimonials
              </span>
              <h2 className="text-headline-lg text-on-surface dark:text-inverse-on-surface">
                What Our{' '}
                <span className="italic text-primary dark:text-accent-gold">
                  Students
                </span>{' '}
                Say
              </h2>
            </div>

            <div className="flex items-center gap-2 text-label-sm text-on-surface dark:text-inverse-on-surface">
              <div className="flex items-center text-accent-gold" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="tabular-nums">
                5 out of 5 stars · Thousands of Google Reviews
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="p-6 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div
                    className="flex items-center gap-1 text-accent-gold"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/85 leading-relaxed">
                    "{review.quote}"
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-variant/20 dark:border-accent-gold/10">
                  <div className="text-label-lg text-on-surface dark:text-inverse-on-surface">
                    {review.name}
                  </div>
                  <div className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/70">
                    {review.course} · {review.platform}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

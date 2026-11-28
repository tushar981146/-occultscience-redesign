import { useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { LIBRARY_RESOURCES } from '../../data/dashboard/Dashborad.js';

export function LibrarySection() {
  const [selectedResource, setSelectedResource] = useState(null);
  const [selectedDiscipline, setSelectedDiscipline] = useState('All');

  const disciplines = [
    'All',
    'Vastu Shastra',
    'Vedic Astrology',
    'Numerology',
    'Card Reading',
  ];

  const items = LIBRARY_RESOURCES.filter(
    (item) =>
      selectedDiscipline === 'All' || item.discipline === selectedDiscipline
  );

  return (
    <section className="w-full py-12 lg:py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
            Research &amp; Study Library
          </span>
          <h1 className="text-headline-lg text-on-surface dark:text-inverse-on-surface">
            Sacred Texts &amp;{' '}
            <span className="italic text-primary dark:text-accent-gold">
              Research Monographs
            </span>
          </h1>
          <p className="text-body-lg text-on-surface-variant dark:text-inverse-on-surface/80">
            Curated study notes, classical commentary, and applied case briefs
            authored by our faculty research cell.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-surface-container-low dark:bg-inverse-surface border border-outline-variant/30 dark:border-accent-gold/15 w-full sm:w-fit">
          {disciplines.map((disc) => (
            <button
              key={disc}
              type="button"
              onClick={() => setSelectedDiscipline(disc)}
              className={`px-3 sm:px-3.5 py-2 rounded-lg text-label-sm transition-colors whitespace-nowrap ${
                selectedDiscipline === disc
                  ? 'bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian'
                  : 'text-on-surface-variant dark:text-inverse-on-surface/80 hover:text-on-surface'
              }`}
            >
              {disc}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((resource) => (
            <article
              key={resource.id}
              className="p-5 sm:p-8 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-label-sm text-primary dark:text-accent-gold">
                  <span>{resource.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{resource.pages} pages</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{resource.readTime}</span>
                </div>
                <h2 className="text-headline-md text-on-surface dark:text-inverse-on-surface">
                  {resource.title}
                </h2>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 leading-relaxed">
                  {resource.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-outline-variant/20 dark:border-accent-gold/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75">
                  By {resource.author}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedResource(resource)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 dark:bg-accent-gold/15 text-primary dark:text-accent-gold text-label-lg hover:bg-primary/20 dark:hover:bg-accent-gold/25 transition-colors whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Read Excerpt</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="library-reader-title"
          onClick={() => setSelectedResource(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface border border-outline-variant/30 dark:border-accent-gold/25 shadow-2xl p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-label-sm text-primary dark:text-accent-gold">
                  {selectedResource.discipline} · {selectedResource.readTime}
                </span>
                <h2
                  id="library-reader-title"
                  className="text-headline-md text-on-surface dark:text-inverse-on-surface mt-1"
                >
                  {selectedResource.title}
                </h2>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75 mt-1">
                  Authored by {selectedResource.author}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                aria-label="Close reader"
                className="p-2 rounded-lg border border-outline-variant/40 dark:border-accent-gold/20 hover:bg-primary/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 pt-2 border-t border-outline-variant/25 dark:border-accent-gold/15">
              {selectedResource.excerpt.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-body-md text-on-surface-variant dark:text-inverse-on-surface/85 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

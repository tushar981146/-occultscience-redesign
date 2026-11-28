import { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/dashboard/Dashborad.js';
import { ResilientImage } from './ResilientImage.jsx';

const GALLERY_CATEGORIES = [
  'All',
  'Ceremony',
  'Graduates',
  'Blessings',
  'Delegates',
];

export function GallerySection({ onViewFullGallery, fullMode = false }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleItems = fullMode
    ? GALLERY_ITEMS.filter(
        (item) =>
          selectedCategory === 'All' || item.category === selectedCategory
      )
    : GALLERY_ITEMS.slice(0, 4);

  return (
    <section className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-12 bg-surface-container-low dark:bg-inverse-surface/40">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
              Gallery
            </span>
            <h2 className="text-headline-lg text-on-surface dark:text-inverse-on-surface">
              Moments from our{' '}
              <span className="italic text-primary dark:text-accent-gold">
                21st Convocation
              </span>
            </h2>
          </div>

          {onViewFullGallery && !fullMode && (
            <button
              type="button"
              onClick={onViewFullGallery}
              className="text-label-lg text-primary dark:text-accent-gold hover:underline self-start md:self-auto whitespace-nowrap"
            >
              View Full Gallery →
            </button>
          )}
        </div>

        {fullMode && (
          <div className="mb-8 flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/30 dark:border-accent-gold/15 w-fit">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-label-sm transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian'
                    : 'text-on-surface-variant dark:text-inverse-on-surface/80 hover:text-on-surface'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            fullMode ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          } gap-6`}
        >
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group text-left rounded-2xl overflow-hidden shadow-md bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 hover:shadow-xl transition-all"
            >
              <div className="overflow-hidden">
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  fallbackLabel={item.title}
                />
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <div className="text-label-sm text-primary dark:text-accent-gold">
                  {item.category} · {item.location}
                </div>
                <h3 className="text-headline-sm text-on-surface dark:text-inverse-on-surface">
                  {item.title}
                </h3>
                <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl overflow-hidden bg-surface-container-lowest dark:bg-inverse-surface border border-accent-gold/25 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <ResilientImage
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="w-full max-h-[65vh] object-cover"
                fallbackLabel={lightboxItem.title}
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 p-2 rounded-lg bg-black/65 text-white hover:bg-black/85 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-1.5">
              <div className="text-label-sm text-primary dark:text-accent-gold">
                {lightboxItem.category} · {lightboxItem.location} ·{' '}
                <span className="tabular-nums">{lightboxItem.year}</span>
              </div>
              <h3 className="text-headline-md text-on-surface dark:text-inverse-on-surface">
                {lightboxItem.title}
              </h3>
              <p className="text-body-md text-on-surface-variant dark:text-inverse-on-surface/80">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

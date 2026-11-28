import { INSTITUTE_IMAGES } from '../../data/dashboard/Dashborad.js';
import { ResilientImage } from './ResilientImage.jsx';

export function Footer({ onNavigate }) {
  const handleNav = (page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-low dark:bg-inverse-surface text-on-surface dark:text-inverse-on-surface py-12 border-t border-primary/10 dark:border-accent-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <ResilientImage
              src={INSTITUTE_IMAGES.emblem}
              alt="All India Institute of Occult Science Emblem"
              className="w-7 h-7 object-contain rounded"
              fallbackLabel="AIIOOS"
            />
            <h3 className="font-headline-sm text-base font-semibold text-primary dark:text-accent-gold">
              All India Institute of Occult Science
            </h3>
          </div>
          <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 leading-relaxed">
            Bridging ancient Vedic wisdom with contemporary academic rigor for
            over 23 years. Regd. Under Govt. of NCT of Delhi.
          </p>
        </div>

        <div>
          <h4 className="text-label-lg mb-4 text-on-surface dark:text-inverse-on-surface">
            Quick Links
          </h4>
          <ul className="space-y-2 text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80">
            <li>
              <button
                type="button"
                onClick={() => handleNav('home')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('about')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('library')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Library
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('gallery')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Gallery
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('tools')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Vedic Tools
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('portal-login')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Portal Login
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-label-lg mb-4 text-on-surface dark:text-inverse-on-surface">
            Courses
          </h4>
          <ul className="space-y-2 text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80">
            <li>
              <button
                type="button"
                onClick={() => handleNav('courses')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Vedic Astrology
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('courses')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Vastu Shastra
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('courses')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Numerology
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('courses')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Palmistry &amp; Tarot
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNav('courses')}
                className="hover:text-primary dark:hover:text-accent-gold transition-colors"
              >
                Reiki &amp; Akashic Records
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-label-lg mb-4 text-on-surface dark:text-inverse-on-surface">
            Contact Info
          </h4>
          <ul className="space-y-2 text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80">
            <li>Kirti Nagar, New Delhi — 110015</li>
            <li className="tabular-nums">+91 96724 36436</li>
            <li>contact@occultscience.in</li>
            <li className="pt-2">
              <button
                type="button"
                onClick={() => handleNav('contact-us')}
                className="text-label-lg text-primary dark:text-accent-gold hover:underline"
              >
                Schedule Campus Visit →
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mt-10 pt-6 border-t border-outline-variant/25 dark:border-accent-gold/15 text-center text-body-sm text-on-surface-variant dark:text-inverse-on-surface/75">
        Copyright © 2026 All India Institute of Occult Science. All rights
        reserved.
      </div>
    </footer>
  );
}

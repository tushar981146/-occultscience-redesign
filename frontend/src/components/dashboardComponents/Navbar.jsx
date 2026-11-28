import { useState } from 'react';
import { Menu, Moon, Sun, User, X } from 'lucide-react';
import { INSTITUTE_IMAGES } from '../../data/dashboard/Dashborad.js';
import { ResilientImage } from './ResilientImage.jsx';

const NAV_ITEMS = [
  { label: 'Courses', path: 'courses' },
  { label: 'Library', path: 'library' },
  { label: 'Gallery', path: 'gallery' },
  { label: 'Tools', path: 'tools' },
  { label: 'About', path: 'about' },
  { label: 'Contact Us', path: 'contact-us' },
];

export function Navbar({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
  session,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (path) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-cream/95 dark:bg-surface-obsidian/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.06)] border-b border-primary/10 dark:border-accent-gold/15 transition-colors duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-primary text-on-primary py-1.5 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-label-sm">
          <span className="truncate">
            Celebrating 23 Years of Trust — Enrol Now for the upcoming demo session
          </span>
          <div className="hidden md:flex items-center gap-5 shrink-0 tabular-nums">
            <a
              href="mailto:contact@occultscience.in"
              className="hover:underline whitespace-nowrap"
            >
              contact@occultscience.in
            </a>
            <span aria-hidden="true">·</span>
            <a href="tel:+919672436436" className="hover:underline whitespace-nowrap">
              +91 96724 36436
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="h-16 sm:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4 lg:gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-accent-gold rounded-lg"
        >
          <ResilientImage
            src={INSTITUTE_IMAGES.emblem}
            alt="All India Institute of Occult Science Emblem"
            className="h-8 w-8 object-contain shrink-0 rounded"
            fallbackLabel="AIIOOS"
          />
          <span className="font-headline-sm text-base sm:text-lg font-semibold text-on-surface dark:text-inverse-on-surface tracking-tight whitespace-nowrap shrink-0 hidden sm:inline">
            All India Institute of Occult Science
          </span>
          <span className="font-headline-sm text-base font-semibold text-on-surface dark:text-inverse-on-surface tracking-tight whitespace-nowrap shrink-0 sm:hidden">
            AIIOOS
          </span>
        </button>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-label-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNavClick(item.path)}
                className={`whitespace-nowrap shrink-0 px-2.5 py-1.5 rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary dark:focus-visible:outline-accent-gold ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container font-bold'
                    : 'text-on-surface-variant dark:text-inverse-on-surface/85 hover:text-primary dark:hover:text-accent-gold'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-full border border-accent-gold/60 dark:border-accent-gold bg-accent-gold/15 dark:bg-accent-gold/20 hover:bg-accent-gold/25 text-primary dark:text-accent-gold text-label-sm sm:text-label-lg font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-accent-gold"
          >
            {isDark ? (
              <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('portal-login')}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-sm sm:text-label-lg font-semibold hover:bg-primary-container dark:hover:bg-secondary-fixed-dim transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <User className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {session
                ? `${session.role.charAt(0).toUpperCase() + session.role.slice(1)} Portal`
                : 'Portal Login'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant/60 dark:border-accent-gold/25 text-on-surface dark:text-inverse-on-surface hover:bg-primary/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-primary/10 dark:border-accent-gold/15 bg-surface-cream dark:bg-surface-obsidian px-4 py-4">
          <nav className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`text-left px-3 py-2.5 rounded-lg text-label-lg transition-colors ${
                currentPage === 'home'
                  ? 'bg-primary text-on-primary dark:bg-accent-gold dark:text-surface-obsidian'
                  : 'text-on-surface dark:text-inverse-on-surface hover:bg-primary/10'
              }`}
            >
              Home
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNavClick(item.path)}
                className={`text-left px-3 py-2.5 rounded-lg text-label-lg transition-colors ${
                  currentPage === item.path
                    ? 'bg-primary text-on-primary dark:bg-accent-gold dark:text-surface-obsidian'
                    : 'text-on-surface dark:text-inverse-on-surface hover:bg-primary/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

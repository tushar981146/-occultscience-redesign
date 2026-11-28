import { useState } from 'react';
import { INSTITUTIONAL_ASSETS } from '../../data/admin/governanceData.js';
import { LogoutButton } from '../common/LogoutButton.jsx';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'my-courses-batches', label: 'My Courses / Batches' },
  { key: 'schedule', label: 'Schedule' },
  { key: 'resources-library', label: 'Resources / Library' },
  { key: 'notice-board', label: 'Notice Board' },
];

export function Navbar({ activeNav, onSelectNav, isDark, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emblemError, setEmblemError] = useState(false);

  const handleNavClick = (key) => {
    onSelectNav(key);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-xl border-b border-outline-variant transition-colors">
      {/* Top Institutional Strip */}
      <div className="bg-[#7A5912] text-[#FFF9EC] text-[11px] sm:text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <span className="truncate font-medium">
            Celebrating 23 Years of Trust — Institutional Governance &amp; Registrar Desk
          </span>
          <div className="hidden md:flex items-center gap-3 shrink-0 tabular-nums">
            <span>contact@occultscience.in</span>
            <span aria-hidden="true">•</span>
            <span>+91 96724 36436</span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="h-16 sm:h-[72px] max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          className="flex items-center gap-2.5 sm:gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1 min-w-0 cursor-pointer"
        >
          {!emblemError ? (
            <img
              src={INSTITUTIONAL_ASSETS.emblemUrl}
              alt="All India Institute of Occult Science Emblem"
              onError={() => setEmblemError(true)}
              className="h-9 w-9 object-cover shrink-0 rounded-full border border-primary/40 bg-surface-container-low"
            />
          ) : (
            <div className="h-9 w-9 rounded-full border border-primary/40 bg-surface-container-low text-primary flex items-center justify-center shrink-0 text-[10px] font-bold">
              AIIOS
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <span className="font-display-serif text-sm sm:text-lg font-bold text-on-surface tracking-tight leading-none truncate">
              All India Institute of Occult Science
            </span>
            <span className="text-[10px] sm:text-[11px] font-medium text-on-surface-variant tracking-wide mt-1 truncate">
              Occult Science Institutional Portal • Est. 2002
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(item.key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                  isActive
                    ? 'text-primary font-semibold bg-surface-container-low border border-primary/30'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-pressed={isDark}
            onClick={onToggleTheme}
            className="h-9 sm:h-10 px-3 sm:px-4 rounded-full bg-surface-container-low hover:bg-surface-container text-primary border border-primary/45 flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[17px]">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span className="text-xs font-semibold hidden sm:inline whitespace-nowrap">
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container shadow-sm shrink-0">
            <span className="material-symbols-outlined text-[18px]">person</span>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-bold leading-tight whitespace-nowrap">
                Dr. Anand Vats
              </span>
              <span className="text-[10px] opacity-80 font-semibold leading-tight whitespace-nowrap">
                Vedic Astrology
              </span>
            </div>
          </div>

          <LogoutButton />

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden h-10 w-10 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-outline-variant bg-surface-cream px-4 py-3 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item.key)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="mt-3 pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">person</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-on-surface leading-tight">Dr. Anand Vats</p>
                <p className="text-xs text-primary font-semibold">Vedic Astrology</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-3.5 py-2 rounded-full bg-surface-container-low border border-primary/45 text-primary text-xs font-semibold flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

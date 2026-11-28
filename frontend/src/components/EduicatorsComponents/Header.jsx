import { useState } from 'react';
import { PORTAL_ASSETS } from '../../data/eduicator/portalData';
import { LogoutButton } from '../common/LogoutButton.jsx';
import { PortalImage } from './PortalImage';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'my-courses-batches', label: 'My Courses' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'resources-library', label: 'Library' },
  { id: 'notice-board', label: 'Notice Board' },
];

export function Header({
  activeRoute,
  onNavigate,
  isDark,
  onToggleTheme,
  onOpenProfileModal,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectRoute = (route) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-colors">
      {/* Top Institutional Ribbon matching Obsidian & Gold theme */}
      <div className="w-full bg-ribbon-gold text-white text-[12px] leading-tight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <span className="truncate font-medium">
            Celebrating 23 Years of Trust — Academic Session 2025–26
          </span>
          <div className="hidden sm:flex items-center gap-3 shrink-0 tabular-nums opacity-95">
            <span>contact@occultscience.in</span>
            <span aria-hidden="true">•</span>
            <span>+91 96724 36436</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-surface/95 backdrop-blur-xl border-b border-outline-variant shadow-[0_2px_12px_rgba(0,0,0,0.22)]">
        <div className="h-16 sm:h-[70px] max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-6">
          {/* Brand Block */}
          <button
            type="button"
            onClick={() => handleSelectRoute('dashboard')}
            className="flex items-center gap-2.5 sm:gap-3 text-left min-w-0 shrink cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
          >
            <PortalImage
              src={PORTAL_ASSETS.emblem}
              alt="All India Institute of Occult Science Emblem"
              className="h-9 w-9 sm:h-10 sm:w-10 object-contain shrink-0"
              fallbackIcon="temple_hindu"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-[16px] sm:text-[19px] font-semibold text-on-surface tracking-tight leading-none truncate">
                All India Institute of Occult Science
              </span>
              <span className="font-label-sm text-[10px] sm:text-[11px] text-primary tracking-wider mt-1 truncate">
                Educator Portal • Est. 2002
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleSelectRoute(item.id)}
                  className={`px-3.5 py-2 rounded-lg font-label-lg text-[14px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-primary bg-surface-container-high border border-primary/35 font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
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
              aria-label="Toggle Light/Dark Theme"
              onClick={onToggleTheme}
              className="h-9 px-3 sm:px-3.5 rounded-full border border-primary/40 bg-surface-container text-primary hover:bg-surface-container-high flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
              <span className="font-label-sm text-[12px] hidden sm:inline">
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenProfileModal}
              className="h-9 px-3 sm:px-4 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-[13px] font-semibold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[17px]">person</span>
              <span className="hidden md:inline">Acharya Ji</span>
              <span className="md:hidden">Profile</span>
            </button>

            <LogoutButton />

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden h-9 w-9 rounded-lg border border-outline-variant bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Responsive Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline-variant bg-surface-cream px-4 sm:px-6 py-3 shadow-lg">
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectRoute(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg font-label-lg text-[14px] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

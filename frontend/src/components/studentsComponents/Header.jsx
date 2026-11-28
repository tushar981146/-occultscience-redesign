import { useState } from 'react';
import { Menu, Moon, Sun, User, X } from 'lucide-react';
import { PORTAL_IMAGES, STUDENT_PROFILE } from '../../data/student/portalData';
import { LogoutButton } from '../common/LogoutButton.jsx';
import { ResilientImage } from './ResilientImage';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'my-courses-batches', label: 'My Courses / Batches' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'resources-library', label: 'Resources / Library' },
  { id: 'notice-board', label: 'Notice Board' },
];

export function Header({
  activeTab,
  onSelectTab,
  isDark,
  onToggleTheme,
  pendingTicketCount,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleNavClick = (tab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Antique Bronze-Gold Institutional Strip (matches screenshot theme) */}
      <div className="hidden sm:block bg-[#7a5e14] text-[#fffdf7] text-xs border-b border-[#e5c158]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4">
          <span className="truncate font-medium">
            Celebrating 23 Years of Trust — Live Jyotish &amp; Vastu Scholar Portal (Est. 2002)
          </span>
          <div className="flex items-center gap-3 shrink-0 font-mono text-[11px] tabular-nums">
            <span>support@occultscience.in</span>
            <span aria-hidden="true">·</span>
            <span>+91 98112 00000</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#fcf9f2]/95 dark:bg-[#13110c]/95 backdrop-blur-xl border-b border-[#9a7215]/20 dark:border-[#e5c158]/15 shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.55)]">
        <div className="h-16 sm:h-[72px] max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c158] rounded-lg shrink-0 cursor-pointer"
          >
            <ResilientImage
              src={PORTAL_IMAGES.emblem}
              alt="All India Institute of Occult Science emblem"
              fallbackLabel="AIIOS"
              className="h-9 w-9 rounded-full object-cover shrink-0 border border-[#e5c158]/50"
            />
            <div className="flex flex-col">
              <span className="font-serif font-semibold text-base sm:text-lg text-[#1f1a12] dark:text-[#f5f0e3] tracking-tight leading-none whitespace-nowrap">
                All India Institute of Occult Science
              </span>
              <span className="hidden sm:block text-[11px] font-semibold text-[#9a7215] dark:text-[#e5c158] tracking-wider uppercase mt-1 whitespace-nowrap">
                Student Institutional Portal · Est. 2002
              </span>
            </div>
          </button>

          {/* Primary Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c158] ${
                    isActive
                      ? 'bg-[#e5c158] text-[#17130a] shadow-sm'
                      : 'text-[#665a43] dark:text-[#d6ccb4] hover:text-[#1f1a12] dark:hover:text-[#e5c158] hover:bg-[#f4eee0] dark:hover:bg-[#231f16]'
                  }`}
                >
                  {item.label}
                  {item.id === 'notice-board' && pendingTicketCount > 0 && (
                    <span
                      className={`ml-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold tabular-nums ${
                        isActive
                          ? 'bg-[#17130a]/15 text-[#17130a]'
                          : 'bg-[#9a7215]/15 dark:bg-[#e5c158]/20 text-[#9a7215] dark:text-[#e5c158]'
                      }`}
                    >
                      {pendingTicketCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle Pill + Scholar Profile */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title="Toggle Light / Dark Mode"
              className="h-9 px-3.5 rounded-full bg-[#f4eee0] dark:bg-[#1b1811] border border-[#9a7215]/35 dark:border-[#e5c158]/40 text-[#1f1a12] dark:text-[#e5c158] hover:border-[#9a7215] dark:hover:border-[#e5c158] flex items-center gap-2 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#e5c158]"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#e5c158]" aria-hidden="true" />
                  <span className="hidden sm:inline">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#9a7215]" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark Mode</span>
                </>
              )}
            </button>

            <LogoutButton />

            {/* Student Profile Button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-label="Open scholar profile summary"
                className="h-9 px-3 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] hover:bg-[#825e0f] dark:hover:bg-[#efd072] flex items-center gap-2 text-xs font-bold cursor-pointer shadow-sm whitespace-nowrap shrink-0"
              >
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden md:inline">{STUDENT_PROFILE.name}</span>
              </button>

              {profileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/25 shadow-2xl p-4 z-50">
                    <div className="flex items-center justify-between border-b border-[#9a7215]/15 dark:border-[#e5c158]/15 pb-3">
                      <div>
                        <p className="font-serif font-bold text-base text-[#1f1a12] dark:text-[#f5f0e3]">
                          {STUDENT_PROFILE.name}
                        </p>
                        <p className="text-xs font-mono text-[#9a7215] dark:text-[#e5c158] tabular-nums">
                          {STUDENT_PROFILE.scholarId}
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#f4eee0] dark:bg-[#231f16] text-[#9a7215] dark:text-[#e5c158] border border-[#9a7215]/20 dark:border-[#e5c158]/25">
                        {STUDENT_PROFILE.semester}
                      </span>
                    </div>
                    <div className="py-3 space-y-2 text-xs text-[#665a43] dark:text-[#b9ae95]">
                      <div className="flex justify-between">
                        <span>Primary Batch</span>
                        <span className="font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">Vedic Jyotish · A2</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Attendance Record</span>
                        <span className="font-semibold text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums">
                          38 / 40 (94%)
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Convocation Status</span>
                        <span className="font-semibold text-[#9a7215] dark:text-[#e5c158]">Eligible (2024)</span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#9a7215]/15 dark:border-[#e5c158]/15 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          handleNavClick('my-courses-batches');
                        }}
                        className="flex-1 py-2 px-3 rounded-lg bg-[#f4eee0] dark:bg-[#231f16] text-xs font-semibold text-[#1f1a12] dark:text-[#f5f0e3] hover:bg-[#ebe1cb] dark:hover:bg-[#2d271c] cursor-pointer"
                      >
                        My Batches
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          handleNavClick('notice-board');
                        }}
                        className="flex-1 py-2 px-3 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-xs font-bold text-white dark:text-[#17130a] cursor-pointer"
                      >
                        My Queries
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Mobile/Tablet Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden w-9 h-9 rounded-lg bg-[#f4eee0] dark:bg-[#1b1811] text-[#1f1a12] dark:text-[#e5c158] flex items-center justify-center border border-[#9a7215]/25 dark:border-[#e5c158]/30 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#fcf9f2] dark:bg-[#17140e] border-t border-[#9a7215]/20 dark:border-[#e5c158]/15 px-4 py-3 space-y-1 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-[#e5c158] text-[#17130a]'
                      : 'text-[#665a43] dark:text-[#d6ccb4] hover:bg-[#f4eee0] dark:hover:bg-[#231f16]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'notice-board' && pendingTicketCount > 0 && (
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#9a7215]/15 dark:bg-[#e5c158]/20 text-[#9a7215] dark:text-[#e5c158] tabular-nums">
                      {pendingTicketCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}

import { useState } from 'react';

export function ScheduleView({ sessions, onOpenHostPortal, onOpenRosterCheck }) {
  const [categoryFilter, setCategoryFilter] = useState('All');

  const visibleSessions =
    categoryFilter === 'All'
      ? sessions
      : sessions.filter((s) => s.category === categoryFilter);

  return (
    <div className="flex flex-col w-full">
      <section className="rounded-xl bg-gradient-to-br from-surface-cream via-surface-container to-surface-cream p-5 sm:p-6 lg:p-8 border border-outline-variant shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              Academic Timetable · Session 2025–26
            </p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface mt-1">
              Teaching <span className="italic text-primary">Schedule</span> &amp; Live Classrooms
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Launch virtual classrooms, verify audio/camera diagnostics, and manage 1-on-1 mentorship hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 bg-surface-container-low p-1 rounded-lg border border-outline-variant self-start md:self-auto">
            {['All', 'Live Lecture', 'Practical Lab', 'Office Hour'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-md font-label-sm text-[12px] transition-colors whitespace-nowrap cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/12 border border-primary/25 text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined">mic</span>
          </div>
          <div>
            <p className="font-label-lg text-on-surface">Rode Wireless Pro</p>
            <p className="font-body-sm text-on-surface-variant">Calibrated · 48kHz Studio Feed</p>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/12 border border-primary/25 text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined">videocam</span>
          </div>
          <div>
            <p className="font-label-lg text-on-surface">4K Overhead Document Cam</p>
            <p className="font-body-sm text-on-surface-variant">Macro focus ready for Hastrekha charts</p>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/12 border border-primary/25 text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined">screen_share</span>
          </div>
          <div>
            <p className="font-label-lg text-on-surface">Lo Shu Interactive Whiteboard</p>
            <p className="font-body-sm text-on-surface-variant">Synced with Batch M-04 &amp; F-08</p>
          </div>
        </div>
      </section>

      <section className="space-y-4 mb-8">
        {visibleSessions.map((sess) => (
          <div
            key={sess.id}
            className={`rounded-xl p-5 border transition-all ${
              sess.isNextLive
                ? 'bg-surface-cream border-primary/50'
                : 'bg-surface-container-lowest border-outline-variant hover:border-primary/40'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-label-sm text-[12px]">
                  <span className="text-primary font-bold">{sess.dayLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-on-surface font-semibold tabular-nums">{sess.timeRange}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-on-surface-variant">{sess.batchCode}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-on-surface-variant">{sess.roomId}</span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  {sess.title}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {sess.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <span className="font-label-sm text-[12px] text-on-surface-variant tabular-nums mr-1">
                  {sess.expectedScholars} Scholars
                </span>
                {sess.isNextLive && (
                  <button
                    type="button"
                    onClick={onOpenRosterCheck}
                    className="px-4 py-2 rounded-lg border border-primary/40 bg-surface-container text-primary font-label-sm text-[13px] hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Roster Check
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenHostPortal(sess)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">play_circle</span>
                  <span>{sess.isNextLive ? 'Start Live Host Session' : 'Launch Room'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

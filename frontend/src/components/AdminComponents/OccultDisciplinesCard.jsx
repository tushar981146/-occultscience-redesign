import { useEffect, useRef, useState } from 'react';

export function OccultDisciplinesCard({ cohorts, onViewAllCohorts, onActionToast }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuContainerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        openMenuId &&
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target)
      ) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [openMenuId]);

  const visibleCohorts =
    activeFilter === 'all'
      ? cohorts.slice(0, 5)
      : cohorts.filter((c) => c.category === activeFilter);

  const getStatusBadgeClasses = (tone) => {
    switch (tone) {
      case 'live':
        return 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300';
      case 'filling':
        return 'bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300';
      case 'concluded':
        return 'bg-surface-container-high text-on-surface-variant';
      default:
        return 'bg-surface-variant text-on-surface-variant';
    }
  };

  const tabs = [
    { key: 'all', label: 'Featured (5)' },
    { key: 'live', label: 'Live (12)' },
    { key: 'upcoming', label: 'Upcoming (18)' },
    { key: 'concluded', label: 'Concluded (6)' },
  ];

  return (
    <div
      ref={menuContainerRef}
      className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant h-full flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-semibold block">
              Curriculum Management
            </span>
            <h3 className="text-xl font-semibold text-on-surface">
              Occult Disciplines &amp; Faculty Batches
            </h3>
          </div>
          <div
            className="flex flex-wrap items-center gap-1 bg-surface-container-low border border-outline-variant/60 p-1 rounded-lg"
            role="tablist"
            aria-label="Filter batches"
          >
            {tabs.map((tab) => {
              const selected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    selected
                      ? 'bg-primary-container text-on-primary-container shadow-xs'
                      : 'bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          {visibleCohorts.map((batch) => (
            <div
              key={batch.id}
              className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/60 hover:border-primary/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative"
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-lg ${batch.iconBgClass} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-[20px]">{batch.icon}</span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-on-surface">{batch.title}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap ${getStatusBadgeClasses(
                        batch.statusTone
                      )}`}
                    >
                      {batch.statusTag}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant mt-0.5 tabular-nums">
                    Lead: {batch.lead} • {batch.batchCode} ({batch.enrolled}/{batch.capacity}{' '}
                    {batch.enrolled === batch.capacity ? 'Full' : 'Enrolled'})
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 self-stretch sm:self-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant/15">
                <div className="text-left sm:text-right">
                  <span className="text-xs text-on-surface font-semibold block">
                    {batch.schedulePrimary}
                  </span>
                  <span
                    className={`text-xs block ${
                      batch.statusTone === 'live'
                        ? 'text-primary font-medium'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {batch.scheduleSecondary}
                  </span>
                </div>
                <div className="relative">
                  <button
                    type="button"
                    aria-label={`Batch options for ${batch.title}`}
                    aria-expanded={openMenuId === batch.id}
                    onClick={() => setOpenMenuId((prev) => (prev === batch.id ? null : batch.id))}
                    className="p-2 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="material-symbols-outlined text-[18px]">more_vert</span>
                  </button>
                  {openMenuId === batch.id && (
                    <div className="absolute right-0 mt-1 w-52 rounded-lg bg-surface-container-lowest shadow-xl border border-outline-variant py-1 z-30">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onActionToast(
                            `Opened attendance roster for ${batch.batchCode} (${batch.enrolled}/${batch.capacity} scholars).`
                          );
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-medium text-on-surface hover:bg-surface-container-low flex items-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">group</span>
                        View Cohort Roster
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onActionToast(
                            `Vidya Stream diagnostics verified for ${batch.batchCode} (${batch.schedulePrimary}).`
                          );
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-medium text-on-surface hover:bg-surface-container-low flex items-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">videocam</span>
                        Check Stream Health
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onActionToast(
                            `Attendance reminder queued for ${batch.batchCode} lead ${batch.lead}.`
                          );
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-medium text-on-surface hover:bg-surface-container-low flex items-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">notifications</span>
                        Notify Faculty Lead
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-3 text-on-surface-variant">
        <span className="text-sm">
          Disciplines also active: Reiki Healing, Graphology, Akashic Matrix
        </span>
        <button
          type="button"
          onClick={onViewAllCohorts}
          className="text-sm text-primary hover:text-primary-container font-semibold flex items-center gap-1 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-1"
        >
          <span>View All 36 Cohorts</span>
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}

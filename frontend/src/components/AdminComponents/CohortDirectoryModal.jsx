import { useMemo, useState } from 'react';

export function CohortDirectoryModal({ isOpen, cohorts, onClose }) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return cohorts;
    return cohorts.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.lead.toLowerCase().includes(q) ||
        c.batchCode.toLowerCase().includes(q) ||
        c.discipline.toLowerCase().includes(q)
    );
  }, [cohorts, search]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cohort-directory-title"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-outline-variant"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-outline-variant flex items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-semibold block">
              36 Active Institutional Cohorts
            </span>
            <h3 id="cohort-directory-title" className="text-lg font-semibold text-on-surface">
              Complete Faculty &amp; Discipline Directory
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cohort directory"
            className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-4 border-b border-outline-variant bg-surface-container-low/50">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by discipline, Acharya name, or batch code..."
            className="w-full px-3.5 py-2 rounded-lg bg-surface-container-lowest text-on-surface text-sm outline-none focus:ring-2 focus:ring-primary border border-outline-variant"
          />
        </div>

        <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
          {filtered.map((batch) => (
            <div
              key={batch.id}
              className="p-3.5 rounded-lg bg-surface-container-low border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-lg ${batch.iconBgClass} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-[18px]">{batch.icon}</span>
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-on-surface truncate">{batch.title}</div>
                  <div className="text-xs text-on-surface-variant truncate tabular-nums">
                    {batch.lead} • {batch.batchCode} • {batch.enrolled}/{batch.capacity} Enrolled
                  </div>
                </div>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="text-xs font-semibold text-primary block">{batch.statusTag}</span>
                <span className="text-xs text-on-surface-variant">{batch.schedulePrimary}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

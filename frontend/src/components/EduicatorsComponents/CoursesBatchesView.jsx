import { useState } from 'react';

export function CoursesBatchesView({
  batches,
  roster,
  selectedBatchId,
  onSelectBatch,
  onToggleAttendance,
  onToggleModuleComplete,
  onOpenBatchAction,
}) {
  const [statusFilter, setStatusFilter] = useState('active');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBatches = batches.filter((b) =>
    statusFilter === 'all' ? true : b.status === statusFilter
  );
  const activeBatch =
    batches.find((b) => b.id === selectedBatchId) || filteredBatches[0] || batches[0];

  const batchRoster = roster.filter(
    (s) =>
      (s.batchCode === activeBatch.code || activeBatch.code === 'BATCH M-04') &&
      (s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="flex flex-col w-full">
      <section className="rounded-xl bg-gradient-to-br from-surface-cream via-surface-container to-surface-cream p-5 sm:p-6 lg:p-8 border border-outline-variant shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              Department of Numerology &amp; Palmistry
            </p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface mt-1">
              My Courses &amp; <span className="italic text-primary">Active Batches</span>
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Manage curriculum pacing, lesson completion milestones, and scholar attendance rosters.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 bg-surface-container-low p-1 rounded-lg border border-outline-variant self-start md:self-auto">
            {['active', 'archived', 'all'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3.5 py-1.5 rounded-md font-label-sm text-[12px] capitalize transition-colors whitespace-nowrap cursor-pointer ${
                  statusFilter === tab
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab === 'all'
                  ? 'All Cohorts'
                  : `${tab} (${batches.filter((b) => b.status === tab).length})`}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-4 space-y-3">
          {filteredBatches.map((batch) => {
            const isSelected = activeBatch.id === batch.id;
            return (
              <button
                key={batch.id}
                type="button"
                onClick={() => onSelectBatch(batch.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-surface-cream border-primary shadow-sm'
                    : 'bg-surface-container-lowest border-outline-variant hover:border-primary/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-sm text-[11px] font-bold text-primary">
                    {batch.code}
                  </span>
                  <span className="font-label-sm text-[12px] text-on-surface-variant tabular-nums">
                    {batch.completionPercent}%
                  </span>
                </div>
                <h2 className="font-headline-sm text-[16px] text-on-surface mt-1">
                  {batch.title}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {batch.scheduleLabel} · {batch.scholarCount} Scholars
                </p>
                <div className="w-full bg-surface-container-high rounded-full h-1.5 mt-3 overflow-hidden">
                  <div
                    className="bg-primary h-1.5 rounded-full transition-all"
                    style={{ width: `${batch.completionPercent}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface-container-lowest p-5 sm:p-6 rounded-xl border border-outline-variant">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-primary font-label-sm text-[12px] font-bold">
                  <span>{activeBatch.code}</span>
                  <span aria-hidden="true">•</span>
                  <span>{activeBatch.roomCode}</span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
                  {activeBatch.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenBatchAction(activeBatch)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary font-label-sm text-[13px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {activeBatch.primaryActionIcon}
                </span>
                <span>{activeBatch.primaryActionLabel}</span>
              </button>
            </div>

            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-5 mb-3">
              Curriculum Modules ({activeBatch.lessonsCompleted}/{activeBatch.totalLessons} Lessons)
            </h3>
            <div className="space-y-2">
              {activeBatch.modules.map((mod) => (
                <div
                  key={mod.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-lg bg-surface-container-low border border-outline-variant"
                >
                  <button
                    type="button"
                    onClick={() => onToggleModuleComplete(activeBatch.id, mod.id)}
                    className="flex items-start sm:items-center gap-3 text-left cursor-pointer"
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] shrink-0 ${
                        mod.completed ? 'text-primary' : 'text-outline'
                      }`}
                    >
                      {mod.completed ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                    <span
                      className={`font-body-sm text-body-sm font-medium ${
                        mod.completed ? 'text-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      {mod.title}
                    </span>
                  </button>
                  <span className="font-label-sm text-[12px] text-on-surface-variant whitespace-nowrap tabular-nums pl-8 sm:pl-0">
                    {mod.dateLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest p-5 sm:p-6 rounded-xl border border-outline-variant">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Scholar Attendance &amp; Practical Standing
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Click any scholar&apos;s today-status button to record live attendance.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search scholar or roll no..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-outline-variant bg-surface text-body-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-outline-variant text-label-sm text-primary">
                    <th className="py-2.5 pr-4 font-semibold">Roll No</th>
                    <th className="py-2.5 pr-4 font-semibold">Scholar</th>
                    <th className="py-2.5 pr-4 font-semibold text-right">Attendance</th>
                    <th className="py-2.5 pr-4 font-semibold text-right">Charts</th>
                    <th className="py-2.5 pr-4 font-semibold">Standing</th>
                    <th className="py-2.5 text-right font-semibold">Today</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant text-body-sm">
                  {batchRoster.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-on-surface-variant">
                        No scholars matched &ldquo;{searchQuery}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    batchRoster.map((scholar) => (
                      <tr key={scholar.id} className="hover:bg-surface-container-low/60">
                        <td className="py-3 pr-4 font-mono text-[12px] text-on-surface-variant tabular-nums whitespace-nowrap">
                          {scholar.rollNo}
                        </td>
                        <td className="py-3 pr-4 font-medium text-on-surface whitespace-nowrap">
                          {scholar.name}
                        </td>
                        <td className="py-3 pr-4 text-right tabular-nums text-on-surface">
                          {scholar.attendancePercent}%
                        </td>
                        <td className="py-3 pr-4 text-right tabular-nums text-on-surface-variant">
                          {scholar.chartsSubmitted}/{scholar.chartsRequired}
                        </td>
                        <td className="py-3 pr-4 text-on-surface-variant whitespace-nowrap">
                          {scholar.standing}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onToggleAttendance(scholar.id)}
                            className={`px-3 py-1 rounded-md font-label-sm text-[12px] transition-colors whitespace-nowrap cursor-pointer ${
                              scholar.presentToday
                                ? 'bg-primary text-on-primary font-semibold'
                                : 'bg-surface-container-high border border-outline-variant text-on-surface-variant'
                            }`}
                          >
                            {scholar.presentToday ? 'Present' : 'Absent'}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

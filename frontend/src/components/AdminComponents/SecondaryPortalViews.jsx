export function SecondaryPortalViews({
  activeNav,
  cohorts,
  notices,
  onBackToDashboard,
  onOpenBroadcast,
  onToast,
}) {
  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-container-lowest rounded-xl p-5 border border-outline-variant">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary block">
            Occult Science Institutional Portal
          </span>
          <h1 className="font-display-serif text-2xl sm:text-3xl font-semibold text-on-surface mt-0.5">
            {activeNav === 'my-courses-batches' && 'Courses & Cohort Allocations'}
            {activeNav === 'schedule' && 'Academic Timetable & Live Vidya Streams'}
            {activeNav === 'resources-library' && 'Vedic Manuscripts & Digital Archive'}
            {activeNav === 'notice-board' && 'Central Notice Board & Circulars'}
          </h1>
        </div>
        <button
          type="button"
          onClick={onBackToDashboard}
          className="px-4 py-2 rounded-lg bg-surface-container-low border border-primary/35 hover:bg-surface-container text-on-surface text-sm font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Governance Dashboard
        </button>
      </div>

      {activeNav === 'my-courses-batches' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cohorts.map((cohort) => (
            <div
              key={cohort.id}
              className="bg-surface-container-lowest rounded-xl p-5 border border-outline-variant shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className={`w-10 h-10 rounded-lg ${cohort.iconBgClass} flex items-center justify-center`}
                  >
                    <span className="material-symbols-outlined text-[20px]">{cohort.icon}</span>
                  </div>
                  <span className="text-xs font-semibold text-primary">{cohort.statusTag}</span>
                </div>
                <h2 className="text-base font-bold text-on-surface">{cohort.title}</h2>
                <p className="text-sm text-on-surface-variant mt-1">{cohort.lead}</p>
              </div>
              <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between text-xs text-on-surface-variant tabular-nums">
                <span>{cohort.batchCode}</span>
                <span className="font-semibold text-on-surface">
                  {cohort.enrolled}/{cohort.capacity} Scholars
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeNav === 'schedule' && (
        <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm space-y-3">
          {cohorts.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <h2 className="text-sm font-bold text-on-surface">{item.title}</h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  {item.lead} • {item.schedulePrimary} • {item.scheduleSecondary}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onToast(`Stream link copied for ${item.batchCode} (${item.schedulePrimary}).`)
                }
                className="px-3.5 py-1.5 rounded-lg bg-primary-container hover:brightness-105 text-on-primary-container text-xs font-semibold self-start sm:self-auto cursor-pointer"
              >
                Copy Vidya Link
              </button>
            </div>
          ))}
        </div>
      )}

      {activeNav === 'resources-library' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Brihat Parashara Hora Shastra — Annotated Syllabus Vol. I–II',
              category: 'Vedic Astrology • PDF Monograph (14.2 MB)',
            },
            {
              title: 'Industrial & Residential Vastu Mandala Cadastre Plates',
              category: 'Vastu Shastra • Technical Plates (22.8 MB)',
            },
            {
              title: 'Chaldean & Pythagorean Grid Diagnostic Workbook',
              category: 'Numerology • Faculty Workbook (8.4 MB)',
            },
            {
              title: 'Samudrik Shastra & Palmistry Mount Reference Atlas',
              category: 'Hastarekha • High-Res Atlas (19.1 MB)',
            },
          ].map((res) => (
            <div
              key={res.title}
              className="bg-surface-container-lowest rounded-xl p-5 border border-outline-variant shadow-sm flex items-center justify-between gap-4"
            >
              <div>
                <h2 className="text-sm font-bold text-on-surface">{res.title}</h2>
                <p className="text-xs text-on-surface-variant mt-1">{res.category}</p>
              </div>
              <button
                type="button"
                onClick={() => onToast(`Prepared institutional download: ${res.title}`)}
                className="px-3.5 py-2 rounded-lg bg-surface-container-low border border-primary/35 hover:bg-surface-container text-on-surface text-xs font-semibold shrink-0 cursor-pointer"
              >
                Download
              </button>
            </div>
          ))}
        </div>
      )}

      {activeNav === 'notice-board' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onOpenBroadcast}
              className="px-4 py-2 rounded-lg bg-primary-container hover:brightness-105 text-on-primary-container text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">campaign</span>
              New Broadcast Notice
            </button>
          </div>
          {notices.map((notice) => (
            <article
              key={notice.id}
              className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-base font-bold text-on-surface">{notice.title}</h2>
                <span className="text-xs text-on-surface-variant tabular-nums">
                  {notice.timestamp}
                </span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">{notice.message}</p>
              <div className="mt-3 text-xs text-primary font-semibold">
                Audience: {notice.audiences.join(', ')} • {notice.estimatedReach}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

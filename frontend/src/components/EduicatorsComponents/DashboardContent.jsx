import { useState } from 'react';
import { PORTAL_ASSETS } from '../../data/eduicator/portalData';
import { PortalImage } from './PortalImage';

export function DashboardContent({
  batches,
  doubts,
  submissions,
  sessions,
  onNavigate,
  onManageBatch,
  onOpenUploadNotes,
  onOpenHostPortal,
  onOpenRosterCheck,
  onOpenConvocationForm,
  onOpenHonorariumSlip,
  onOpenBatchAction,
  onMarkAllDoubtsAddressed,
  onReplyDoubt,
  onOpenPalmImpression,
  onApproveSubmission,
  onCompleteSubmission,
  onAnnotateSubmission,
  onRequestRescan,
  onOpenEvaluationLedger,
  onOpenInfoModal,
}) {
  const [batchFilter, setBatchFilter] = useState('active');
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [activeReplyMode, setActiveReplyMode] = useState('text');
  const [replyDraft, setReplyDraft] = useState('');

  const [annotatingId, setAnnotatingId] = useState(null);
  const [annotationDraft, setAnnotationDraft] = useState('');
  const [rescanId, setRescanId] = useState(null);
  const [rescanDraft, setRescanDraft] = useState(
    'Please upload a well-lit orthogonal ink print under natural light.'
  );

  const activeBatches = batches.filter((b) => b.status === 'active');
  const archivedBatches = batches.filter((b) => b.status === 'archived');
  const displayedBatches = batchFilter === 'active' ? activeBatches.slice(0, 3) : archivedBatches;

  const pendingDoubtsCount = doubts.filter((d) => !d.addressed).length;
  const pendingSubmissions = submissions.filter((s) => s.status === 'pending');
  const primarySession = sessions[0];
  const remainingTodaySessions = sessions.filter((s) => s.dayLabel === 'Today' && !s.isNextLive);

  const handleOpenReplyComposer = (doubtId, mode) => {
    if (activeReplyId === doubtId && activeReplyMode === mode) {
      setActiveReplyId(null);
      return;
    }
    setActiveReplyId(doubtId);
    setActiveReplyMode(mode);
    setReplyDraft(
      mode === 'voice'
        ? 'Voice Note (0:42): Recommend keeping a small pure silver square yantra first to harmonize Venus in the 4th house before placing a crystal pyramid.'
        : ''
    );
  };

  const handleSubmitReply = (doubtId) => {
    const trimmed = replyDraft.trim();
    if (!trimmed) return;
    onReplyDoubt(doubtId, trimmed, activeReplyMode);
    setActiveReplyId(null);
    setReplyDraft('');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Educator Welcome & Academic Banner */}
      <section className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-surface-cream via-surface-container to-surface-cream shadow-sm border border-outline-variant p-5 sm:p-6 lg:p-8 mb-6 sm:mb-8">
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 -bottom-20 w-64 h-64 rounded-full bg-primary/5 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="relative shrink-0 w-fit">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shadow-md border border-primary/30 bg-surface-container">
                <PortalImage
                  src={PORTAL_ASSETS.acharyaPortrait}
                  alt="Acharya Nawal Kishore Ji — Faculty & Senior Acharya"
                  className="w-full h-full object-cover"
                  fallbackIcon="person"
                  fallbackTitle="Acharya Ji"
                />
              </div>
              <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-primary text-on-primary font-label-sm text-[11px] font-bold shadow flex items-center gap-1 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-on-primary" /> Active
              </span>
            </div>

            <div className="flex flex-col min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full border border-primary/35 bg-primary/10 text-primary font-label-sm text-[11px] font-semibold tracking-wide whitespace-nowrap">
                  Faculty &amp; Senior Acharya
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant font-label-sm text-[11px] whitespace-nowrap tabular-nums">
                  ID: AIIOOS-FAC-014
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high border border-outline-variant text-primary font-label-sm text-[11px] font-medium whitespace-nowrap tabular-nums">
                  Session 2025–26
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight text-balance">
                Pranam, Acharya <span className="italic text-primary">Nawal Kishore Ji</span>
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1.5">
                Department of Numerology &amp; Palmistry •{' '}
                <span className="font-semibold text-primary">
                  {activeBatches.length} Batches in Session Today
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenUploadNotes}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-primary/40 bg-surface-container hover:bg-surface-container-high text-primary font-label-lg text-[14px] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[19px]">assignment</span>
              <span>Upload Lecture Notes</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenHostPortal(primarySession)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-[14px] font-semibold shadow-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[19px]">cast_for_education</span>
              <span>Launch Host Portal</span>
            </button>
          </div>
        </div>
      </section>

      {/* Faculty Quick Metrics Row (4 Cards) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 sm:mb-8">
        <button
          type="button"
          onClick={() => onNavigate('my-courses-batches')}
          className="text-left bg-surface-container-lowest p-5 rounded-xl border border-outline-variant hover:border-primary/45 transition-all flex flex-col justify-between cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              Active Batches
            </span>
            <div className="w-9 h-9 rounded-full bg-primary/12 border border-primary/25 flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[20px]">menu_book</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display-lg text-display-lg text-on-surface tabular-nums">
                {activeBatches.length}
              </span>
              <span className="font-label-sm text-label-sm text-primary font-semibold">
                Active cohorts
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              Masters M-04, Palmistry P-02, Foundation F-08 &amp; Weekend
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('my-courses-batches')}
          className="text-left bg-surface-container-lowest p-5 rounded-xl border border-outline-variant hover:border-primary/45 transition-all flex flex-col justify-between cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              Enrolled Scholars
            </span>
            <div className="w-9 h-9 rounded-full bg-primary/12 border border-primary/25 flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[20px]">groups</span>
            </div>
          </div>
          <div className="mt-4 w-full">
            <div className="flex items-baseline gap-2">
              <span className="font-display-lg text-display-lg text-on-surface tabular-nums">
                184
              </span>
              <span className="font-label-sm text-label-sm text-primary font-bold tabular-nums">
                96% active
              </span>
            </div>
            <div className="w-full bg-surface-container-high rounded-full h-1.5 mt-3 overflow-hidden">
              <div className="bg-primary h-1.5 rounded-full" style={{ width: '96%' }} />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('schedule')}
          className="text-left bg-surface-container-lowest p-5 rounded-xl border border-outline-variant hover:border-primary/45 transition-all flex flex-col justify-between cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              Sessions This Month
            </span>
            <div className="w-9 h-9 rounded-full bg-primary/12 border border-primary/25 flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[20px]">live_tv</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display-lg text-display-lg text-on-surface tabular-nums">
                28
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant tabular-nums">
                / 32 completed
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 tabular-nums">
              Next scheduled at 5:00 PM IST (Today)
            </p>
          </div>
        </button>

        <a
          href="#doubt-desk"
          className="text-left bg-surface-container-lowest p-5 rounded-xl border border-outline-variant hover:border-primary/45 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              Doubt Queries
            </span>
            <div className="w-9 h-9 rounded-full bg-error-container border border-error/25 flex items-center justify-center text-on-error-container shrink-0">
              <span className="material-symbols-outlined text-[20px]">mark_chat_unread</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display-lg text-display-lg text-primary tabular-nums">
                {pendingDoubtsCount > 0 ? pendingDoubtsCount + 4 : 0}
              </span>
              <span className="font-label-sm text-label-sm text-error font-semibold">
                {pendingDoubtsCount > 0 ? 'Needs review' : 'All addressed'}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              3 Palm photo evaluations, 4 karmic calculations
            </p>
          </div>
        </a>
      </section>

      {/* Main Bento Grid: Live Class Stage + Convocation/Honorarium */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6 sm:mb-8">
        {/* Live Class Host Console (8 cols) */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="bg-surface-container-lowest p-5 sm:p-6 lg:p-8 rounded-xl border border-outline-variant relative overflow-hidden h-full flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[22px]">podium</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Upcoming Teaching Console
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/12 border border-primary/30 text-primary font-label-sm text-[12px] font-semibold whitespace-nowrap shrink-0 tabular-nums">
                  <span className="w-2 h-2 rounded-full bg-primary animate-ping" /> Live in 42 mins
                </span>
              </div>

              {/* Master Session Card */}
              <div className="bg-surface-cream rounded-xl p-4 sm:p-6 border border-outline-variant">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-primary font-label-sm text-[12px] font-semibold uppercase tracking-wider">
                      <span>{primarySession.batchCode}</span>
                      <span aria-hidden="true">•</span>
                      <span>{primarySession.roomId}</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-surface mt-1.5">
                      {primarySession.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                      {primarySession.description}
                    </p>
                  </div>
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-2 shrink-0">
                    <span className="font-label-lg text-[13px] font-bold text-primary bg-surface-container-high border border-primary/30 px-3 py-1.5 rounded-md whitespace-nowrap tabular-nums">
                      {primarySession.timeRange}
                    </span>
                    <span className="font-label-sm text-[12px] text-on-surface-variant whitespace-nowrap tabular-nums">
                      Expected: {primarySession.expectedScholars} Scholars
                    </span>
                  </div>
                </div>

                {/* Classroom Diagnostic & Pre-flight Bar */}
                <div className="mt-6 pt-4 border-t border-outline-variant flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-on-surface-variant font-label-sm text-[12px]">
                    <div className="flex items-center gap-1.5 text-primary whitespace-nowrap">
                      <span className="material-symbols-outlined text-[17px]">mic</span>
                      <span>Rode Wireless Pro (Ready)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-primary whitespace-nowrap">
                      <span className="material-symbols-outlined text-[17px]">videocam</span>
                      <span>4K Overhead Document Cam</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-on-surface whitespace-nowrap">
                      <span className="material-symbols-outlined text-[17px] text-primary">
                        screen_share
                      </span>
                      <span>Whiteboard synced</span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full xl:w-auto">
                    <button
                      type="button"
                      onClick={onOpenRosterCheck}
                      className="px-4 py-2 rounded-lg border border-primary/40 bg-surface-container hover:bg-surface-container-high text-primary font-label-lg text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
                    >
                      Roster Check (46)
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenHostPortal(primarySession)}
                      className="px-5 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-lg text-[13px] font-semibold shadow flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">play_circle</span>
                      <span>Start Live Host Session</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Mini Timeline of Rest of Day */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2.5 gap-2">
                <h4 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  Remaining Schedule Today
                </h4>
                <button
                  type="button"
                  onClick={() => onNavigate('schedule')}
                  className="font-label-sm text-label-sm text-primary hover:underline cursor-pointer whitespace-nowrap"
                >
                  Full Timetable →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {remainingTodaySessions.map((sess) => (
                  <button
                    key={sess.id}
                    type="button"
                    onClick={() => onOpenHostPortal(sess)}
                    className="p-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container border border-outline-variant flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          sess.statusTone === 'gold' ? 'bg-primary' : 'bg-outline'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="font-headline-sm text-on-surface text-[14px] leading-tight truncate">
                          {sess.title}
                        </p>
                        <p className="font-body-sm text-on-surface-variant text-[12px] truncate mt-0.5">
                          {sess.description}
                        </p>
                      </div>
                    </div>
                    <span className="font-label-sm text-[12px] text-primary font-semibold shrink-0 tabular-nums">
                      {sess.startTimeShort}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Convocation & Honorarium (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant flex flex-col justify-between flex-1">
            <div>
              <div className="flex items-center justify-between mb-3 gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-primary/12 border border-primary/30 text-primary font-label-sm text-[11px] font-semibold whitespace-nowrap">
                  Official Briefing
                </span>
                <span className="text-on-surface-variant font-label-sm text-[12px] whitespace-nowrap">
                  22nd Convocation Day
                </span>
              </div>
              <div className="rounded-lg overflow-hidden h-44 w-full relative mb-4 border border-outline-variant">
                <PortalImage
                  src={PORTAL_ASSETS.convocationStage}
                  alt="Convocation Felicitation Ceremony at All India Institute of Occult Science"
                  className="w-full h-full object-cover"
                  fallbackIcon="workspace_premium"
                  fallbackTitle="22nd Convocation Felicitation"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-obsidian/90 via-surface-obsidian/20 to-transparent flex items-end p-4">
                  <p className="text-white font-serif text-[16px] font-semibold leading-snug">
                    Academic Excellence Awards 2025 Felicitations
                  </p>
                </div>
              </div>
              <h3 className="font-headline-sm text-on-surface text-[16px]">
                Final List Submission for Gold Medalist Nominees
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 leading-relaxed">
                Faculty members are requested by the Academic Council to submit top 3 meritorious
                scholars from Batch M-03 and P-01 for Convocation honorariums by Friday evening.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onOpenConvocationForm}
                className="font-label-sm text-label-sm text-primary font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Review Submission Form</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
              <span className="font-label-sm text-label-sm text-on-surface-variant tabular-nums">
                Due Oct 31
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-surface-cream to-surface-container p-5 rounded-xl border border-outline-variant">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">payments</span>
                <h4 className="font-headline-sm text-[15px] text-on-surface">Faculty Honorarium</h4>
              </div>
              <span className="font-label-sm text-[12px] text-primary font-bold whitespace-nowrap">
                Cycle: Sep-Oct
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
              32 lecture credits logged • Disbursement processed through Central Accounts AIIOOS.
            </p>
            <div className="mt-4 flex items-center justify-between bg-surface-container-lowest p-3 rounded-lg border border-outline-variant gap-2">
              <span className="font-label-sm text-[12px] text-on-surface-variant">
                Monthly Statement
              </span>
              <button
                type="button"
                onClick={onOpenHonorariumSlip}
                className="font-label-sm text-[12px] text-primary font-semibold hover:underline cursor-pointer whitespace-nowrap"
              >
                Download Slip (PDF)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Batch Management & Syllabus Track Section */}
      <section className="mb-6 sm:mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Curriculum &amp; <span className="italic text-primary">Batch Oversight</span>
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Monitor student progression, assignment chart submissions, and lesson pacing.
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-surface-container-low p-1 rounded-lg border border-outline-variant self-start md:self-auto">
            <button
              type="button"
              onClick={() => setBatchFilter('active')}
              className={`px-3.5 py-1.5 rounded-md font-label-sm text-[12px] transition-colors whitespace-nowrap cursor-pointer ${
                batchFilter === 'active'
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Active Batches ({activeBatches.length})
            </button>
            <button
              type="button"
              onClick={() => setBatchFilter('archived')}
              className={`px-3.5 py-1.5 rounded-md font-label-sm text-[12px] transition-colors whitespace-nowrap cursor-pointer ${
                batchFilter === 'archived'
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Archived ({archivedBatches.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {displayedBatches.map((batch) => (
            <div
              key={batch.id}
              className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant flex flex-col justify-between hover:border-primary/45 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/12 border border-primary/30 text-primary font-label-sm text-[11px] font-bold whitespace-nowrap">
                    {batch.code}
                  </span>
                  <span className="font-label-sm text-[12px] text-on-surface-variant text-right">
                    {batch.scheduleLabel}
                  </span>
                </div>
                <h3 className="font-headline-sm text-on-surface mt-3">{batch.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {batch.subtitle}
                </p>

                <div className="mt-5 space-y-3">
                  <div>
                    <div className="flex justify-between font-label-sm text-[12px] mb-1.5 tabular-nums gap-2">
                      <span className="text-on-surface-variant">Syllabus Completion</span>
                      <span className="font-bold text-primary">
                        {batch.completionPercent}% ({batch.lessonsCompleted}/{batch.totalLessons}{' '}
                        Lessons)
                      </span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${batch.completionPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1 text-on-surface-variant font-label-sm text-[12px]">
                    <div className="bg-surface-container-low border border-outline-variant p-2.5 rounded-lg flex flex-col">
                      <span className="text-on-surface font-semibold text-[14px] tabular-nums">
                        {batch.scholarCount} Scholars
                      </span>
                      <span className="tabular-nums">{batch.attendancePercent}% Attendance</span>
                    </div>
                    <div className="bg-surface-container-low border border-outline-variant p-2.5 rounded-lg flex flex-col">
                      <span className="text-primary font-semibold text-[14px] tabular-nums">
                        {batch.metricHighlightValue}
                      </span>
                      <span>{batch.metricHighlightLabel}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenBatchAction(batch)}
                  className="font-label-sm text-[12px] text-primary font-bold hover:underline flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {batch.primaryActionIcon}
                  </span>
                  <span>{batch.primaryActionLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onManageBatch(batch.id)}
                  className="font-label-sm text-[12px] text-on-surface-variant hover:text-primary whitespace-nowrap cursor-pointer"
                >
                  Manage Roster →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student Doubt Desk & Review Console (Split Interactive Panel) */}
      <section id="doubt-desk" className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6 sm:mb-8">
        {/* Doubt Queries Inbox (7 cols) */}
        <div className="lg:col-span-7 bg-surface-container-lowest p-5 sm:p-6 rounded-xl border border-outline-variant">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface flex flex-wrap items-center gap-2">
                <span>Student Doubts &amp; Query Desk</span>
                <span className="px-2.5 py-0.5 rounded-full bg-primary/12 border border-primary/30 text-primary font-label-sm text-[11px] font-bold whitespace-nowrap tabular-nums">
                  {pendingDoubtsCount > 0 ? `${pendingDoubtsCount} Pending` : '0 Pending'}
                </span>
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Direct pedagogical queries submitted after live lectures.
              </p>
            </div>
            <button
              type="button"
              onClick={onMarkAllDoubtsAddressed}
              disabled={pendingDoubtsCount === 0}
              className="text-primary hover:underline disabled:opacity-40 font-label-sm text-[12px] font-semibold whitespace-nowrap cursor-pointer"
            >
              Mark All Addressed
            </button>
          </div>

          <div className="space-y-4">
            {doubts.slice(0, 2).map((doubt) => (
              <div
                key={doubt.id}
                className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors border border-outline-variant"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/30 text-primary font-label-lg text-[13px] font-bold flex items-center justify-center shrink-0">
                      {doubt.initials}
                    </div>
                    <div>
                      <span className="font-label-lg text-[14px] text-on-surface font-semibold">
                        {doubt.studentName}
                      </span>{' '}
                      <span className="text-on-surface-variant font-label-sm text-[12px]">
                        • {doubt.batchCode}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {doubt.addressed && (
                      <span className="px-2 py-0.5 rounded bg-primary/15 text-primary font-label-sm text-[11px] font-semibold">
                        Addressed
                      </span>
                    )}
                    <span className="font-label-sm text-[12px] text-on-surface-variant tabular-nums">
                      {doubt.timeAgo}
                    </span>
                  </div>
                </div>

                <p className="font-body-md text-[15px] text-on-surface mt-3 leading-relaxed">
                  {doubt.message}
                </p>

                {doubt.replyText && (
                  <div className="mt-3 p-3 rounded-lg bg-surface-container-lowest border border-primary/30 text-body-sm text-on-surface">
                    <span className="font-semibold text-primary mr-1">
                      {doubt.replyType === 'voice' ? 'Voice Note Sent:' : 'Faculty Reply:'}
                    </span>
                    {doubt.replyText}
                  </div>
                )}

                <div className="mt-4 pt-2 flex flex-wrap items-center justify-between gap-2">
                  {doubt.hasAttachment ? (
                    <>
                      <span className="inline-flex items-center gap-1 font-label-sm text-[12px] text-primary font-semibold">
                        <span className="material-symbols-outlined text-[16px]">attach_file</span>
                        {doubt.attachmentLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenPalmImpression(doubt)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-primary/40 bg-surface-container text-primary font-label-sm text-[12px] hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                        <span>Examine Impression</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenReplyComposer(doubt.id, 'voice')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-[12px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]">mic</span>
                          <span>Send Voice Note</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenReplyComposer(doubt.id, 'text')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-high text-on-surface font-label-sm text-[12px] hover:border-primary/40 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]">reply</span>
                          <span>Text Reply</span>
                        </button>
                      </div>
                      <span className="font-label-sm text-[12px] text-primary font-medium">
                        {doubt.topic}
                      </span>
                    </>
                  )}
                </div>

                {activeReplyId === doubt.id && (
                  <div className="mt-3 p-3 rounded-lg bg-surface-container-lowest border border-primary/35 space-y-2">
                    <div className="flex items-center justify-between text-[12px] text-on-surface-variant">
                      <span className="font-semibold text-primary">
                        {activeReplyMode === 'voice'
                          ? 'Voice Note Transcript Preview'
                          : 'Compose Text Guidance'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveReplyId(null)}
                        className="text-on-surface-variant hover:text-on-surface cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={replyDraft}
                      onChange={(e) => setReplyDraft(e.target.value)}
                      placeholder="Write your pedagogical guidance for the scholar..."
                      className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleSubmitReply(doubt.id)}
                        className="px-4 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-[12px] font-semibold hover:bg-primary-container transition-colors cursor-pointer"
                      >
                        {activeReplyMode === 'voice' ? 'Send Voice Reply' : 'Send Text Reply'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Practical Chart Submissions Desk (5 cols) */}
        <div className="lg:col-span-5 bg-surface-container-lowest p-5 sm:p-6 rounded-xl border border-outline-variant flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 gap-2">
              <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">draw</span>
                <span>Chart Submissions Review</span>
              </h2>
              <span className="font-label-sm text-[12px] text-on-surface-variant whitespace-nowrap tabular-nums">
                Pending ({pendingSubmissions.length + 9})
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
              Evaluate scholar practical case charts before practical certifications are sanctioned.
            </p>

            <div className="space-y-3">
              {submissions.slice(0, 2).map((sub) => {
                const isPrimaryTone = sub.accentTone === 'primary';
                return (
                  <div
                    key={sub.id}
                    className="p-4 rounded-lg bg-surface-cream border border-outline-variant"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label-sm text-[11px] font-bold text-primary">
                        {sub.referenceTag}
                      </span>
                      <span className="font-label-sm text-[12px] text-on-surface-variant">
                        {sub.batchCode}
                      </span>
                    </div>
                    <p className="font-label-lg text-[14px] font-semibold text-on-surface mt-1">
                      {sub.title}
                    </p>
                    <p className="font-body-sm text-[13px] text-on-surface-variant mt-0.5">
                      Submitted by {sub.submittedBy} • {sub.formatLabel}
                    </p>

                    {sub.annotation && (
                      <p className="mt-2 text-[12px] text-on-surface bg-surface-container-lowest px-2.5 py-1.5 rounded border border-outline-variant">
                        <span className="font-semibold text-primary">Faculty Note:</span>{' '}
                        {sub.annotation}
                      </p>
                    )}

                    {sub.status !== 'pending' ? (
                      <div className="mt-3 text-[12px] font-semibold text-primary">
                        {sub.status === 'approved'
                          ? `Approved (${sub.grade || 'Grade A+'})`
                          : sub.status === 'completed'
                          ? 'Evaluation Completed'
                          : 'Re-scan Requested'}
                      </div>
                    ) : (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {isPrimaryTone ? (
                          <>
                            <button
                              type="button"
                              onClick={() => onApproveSubmission(sub.id)}
                              className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-[12px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Approve (Grade A+)
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setAnnotatingId(annotatingId === sub.id ? null : sub.id);
                                setAnnotationDraft(sub.annotation || '');
                              }}
                              className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-high text-on-surface font-label-sm text-[12px] hover:border-primary/40 transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Add Annotation
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => onCompleteSubmission(sub.id)}
                              className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-[12px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Mark Completed
                            </button>
                            <button
                              type="button"
                              onClick={() => setRescanId(rescanId === sub.id ? null : sub.id)}
                              className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-high text-on-surface font-label-sm text-[12px] hover:border-primary/40 transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Request Re-scan
                            </button>
                          </>
                        )}
                      </div>
                    )}

                    {annotatingId === sub.id && (
                      <div className="mt-2.5 flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={annotationDraft}
                          onChange={(e) => setAnnotationDraft(e.target.value)}
                          placeholder="Add chart review annotation..."
                          className="flex-1 rounded-lg border border-outline-variant bg-surface px-2.5 py-1.5 text-body-sm text-on-surface focus:outline-none focus:border-primary"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (annotationDraft.trim()) {
                              onAnnotateSubmission(sub.id, annotationDraft.trim());
                              setAnnotatingId(null);
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-[12px] font-semibold cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    )}

                    {rescanId === sub.id && (
                      <div className="mt-2.5 flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={rescanDraft}
                          onChange={(e) => setRescanDraft(e.target.value)}
                          className="flex-1 rounded-lg border border-outline-variant bg-surface px-2.5 py-1.5 text-body-sm text-on-surface focus:outline-none focus:border-primary"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (rescanDraft.trim()) {
                              onRequestRescan(sub.id, rescanDraft.trim());
                              setRescanId(null);
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-[12px] font-semibold cursor-pointer"
                        >
                          Send
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-outline-variant text-center">
            <button
              type="button"
              onClick={onOpenEvaluationLedger}
              className="font-label-sm text-[13px] text-primary font-bold hover:underline cursor-pointer"
            >
              Access Complete Institutional Evaluation Ledger →
            </button>
          </div>
        </div>
      </section>

      {/* Institutional Pedagogical Oath & Quick Navigation Bar */}
      <section className="bg-surface-container-low rounded-xl p-5 sm:p-6 border border-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-primary/12 border border-primary/30 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[22px]">auto_stories</span>
          </div>
          <div>
            <p className="font-headline-sm text-[16px] text-on-surface">
              Faculty Code of Spiritual Integrity
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              &ldquo;Vidya Dadati Vinayam&rdquo; — Imparting authentic occult wisdom adhering to the
              Maharishi Parashara traditions and Vedic authenticity.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={() => onOpenInfoModal('handbook')}
            className="flex-1 sm:flex-none px-4 py-2 rounded-lg border border-primary/40 bg-surface-container text-primary font-label-sm text-[13px] hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
          >
            Faculty Academic Handbook
          </button>
          <button
            type="button"
            onClick={() => onOpenInfoModal('support')}
            className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-primary text-on-primary font-label-sm text-[13px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap cursor-pointer"
          >
            Support Desk
          </button>
        </div>
      </section>
    </div>
  );
}

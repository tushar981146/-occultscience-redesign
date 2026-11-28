import { useEffect, useState } from 'react';

export function PortalModals({
  modal,
  onClose,
  roster,
  onToggleAttendance,
  submissions,
  onApproveSubmission,
  onCompleteSubmission,
  onAddResource,
  onReplyDoubt,
  onShowToast,
}) {
  useEffect(() => {
    if (modal.type === 'none') return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal.type, onClose]);

  if (modal.type === 'none') return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-surface-container-lowest border border-primary/35 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-5 sm:p-6 text-on-surface"
        onClick={(e) => e.stopPropagation()}
      >
        {modal.type === 'host-portal' && (
          <HostPortalContent
            session={modal.session}
            onClose={onClose}
            onShowToast={onShowToast}
          />
        )}

        {modal.type === 'upload-notes' && (
          <UploadNotesContent
            onClose={onClose}
            onAddResource={onAddResource}
            onShowToast={onShowToast}
          />
        )}

        {modal.type === 'roster-check' && (
          <RosterCheckContent
            roster={roster}
            onToggleAttendance={onToggleAttendance}
            onClose={onClose}
            onShowToast={onShowToast}
          />
        )}

        {modal.type === 'convocation-form' && (
          <ConvocationFormContent onClose={onClose} onShowToast={onShowToast} />
        )}

        {modal.type === 'honorarium-slip' && (
          <HonorariumSlipContent onClose={onClose} onShowToast={onShowToast} />
        )}

        {modal.type === 'palm-impression' && (
          <PalmImpressionContent
            doubt={modal.doubt}
            onReplyDoubt={onReplyDoubt}
            onClose={onClose}
            onShowToast={onShowToast}
          />
        )}

        {modal.type === 'evaluation-ledger' && (
          <EvaluationLedgerContent
            submissions={submissions}
            onApproveSubmission={onApproveSubmission}
            onCompleteSubmission={onCompleteSubmission}
            onClose={onClose}
          />
        )}

        {modal.type === 'batch-action' && (
          <BatchActionContent
            batch={modal.batch}
            onClose={onClose}
            onShowToast={onShowToast}
          />
        )}

        {modal.type === 'info' && (
          <InfoModalContent topic={modal.topic} onClose={onClose} onShowToast={onShowToast} />
        )}
      </div>
    </div>
  );
}

function ModalHeader({ kicker, title, onClose }) {
  return (
    <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant mb-4">
      <div className="min-w-0">
        <p className="font-label-sm text-[11px] text-primary uppercase tracking-wider font-bold">
          {kicker}
        </p>
        <h2 className="font-headline-md text-[22px] sm:text-[24px] leading-snug text-on-surface mt-0.5">
          {title}
        </h2>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="w-9 h-9 rounded-lg border border-outline-variant bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center shrink-0 cursor-pointer"
      >
        <span className="material-symbols-outlined text-[20px]">close</span>
      </button>
    </div>
  );
}

function HostPortalContent({ session, onClose, onShowToast }) {
  const [micActive, setMicActive] = useState(true);
  const [camActive, setCamActive] = useState(true);
  const [boardActive, setBoardActive] = useState(true);
  const [liveStarted, setLiveStarted] = useState(false);

  return (
    <div>
      <ModalHeader
        kicker={`${session?.batchCode || 'Batch M-04'} · ${session?.roomId || 'Room #Vedic-Live-04'}`}
        title={liveStarted ? 'Live Teaching Stage Active' : 'Live Host Studio Pre-Flight'}
        onClose={onClose}
      />

      <div className="rounded-xl bg-surface-cream border border-outline-variant p-4 mb-4">
        <p className="font-headline-sm text-on-surface">
          {session?.title ||
            'Lo Shu Grid Advanced Combinations & Karmic Debt Numbers (13/4, 14/5, 16/7, 19/1)'}
        </p>
        <p className="font-body-sm text-on-surface-variant mt-1">
          {session?.timeRange || '05:00 PM – 06:45 PM'} · Expected {session?.expectedScholars || 46}{' '}
          Scholars in Waiting Room
        </p>
      </div>

      <div className="rounded-xl bg-surface-obsidian border border-primary/30 text-white p-5 mb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            {liveStarted ? 'Broadcasting Live · 1080p HD' : 'Studio Feed Standby'}
          </span>
          <p className="font-headline-sm text-[17px]">
            {boardActive ? 'Lo Shu Grid & Karmic Matrix Whiteboard Synced' : 'Camera Presenter View'}
          </p>
          <p className="text-xs text-white/75">
            Rode Wireless Pro: {micActive ? 'Nominal (-12 dB)' : 'Muted'} · Overhead Doc Cam:{' '}
            {camActive ? 'Ready' : 'Off'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 bg-white/5 border border-primary/30 p-2.5 rounded-lg shrink-0 font-mono text-sm tabular-nums">
          {[4, 9, 2, 3, 5, 7, 8, 1, 6].map((n) => (
            <div
              key={n}
              className={`w-9 h-9 rounded flex items-center justify-center font-bold ${
                n === 4 || n === 9 ? 'bg-primary text-on-primary' : 'bg-white/10 text-white'
              }`}
            >
              {n}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-5">
        <button
          type="button"
          onClick={() => setMicActive((v) => !v)}
          className={`p-3 rounded-lg border text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
            micActive
              ? 'bg-primary/15 border-primary/40 text-primary'
              : 'bg-surface-container border-outline-variant text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {micActive ? 'mic' : 'mic_off'}
          </span>
          <span>{micActive ? 'Mic Ready' : 'Mic Muted'}</span>
        </button>

        <button
          type="button"
          onClick={() => setCamActive((v) => !v)}
          className={`p-3 rounded-lg border text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
            camActive
              ? 'bg-primary/15 border-primary/40 text-primary'
              : 'bg-surface-container border-outline-variant text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {camActive ? 'videocam' : 'videocam_off'}
          </span>
          <span>{camActive ? 'Doc Cam On' : 'Doc Cam Off'}</span>
        </button>

        <button
          type="button"
          onClick={() => setBoardActive((v) => !v)}
          className={`p-3 rounded-lg border text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
            boardActive
              ? 'bg-primary/15 border-primary/40 text-primary'
              : 'bg-surface-container border-outline-variant text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">screen_share</span>
          <span>{boardActive ? 'Board Synced' : 'Board Hidden'}</span>
        </button>
      </div>

      <div className="flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label-sm cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            setLiveStarted((prev) => !prev);
            onShowToast(
              liveStarted
                ? 'Live host session paused and saved.'
                : 'Classroom broadcast started for enrolled scholars.'
            );
          }}
          className="px-5 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">
            {liveStarted ? 'stop_circle' : 'play_circle'}
          </span>
          <span>{liveStarted ? 'End Broadcast' : 'Go Live Now'}</span>
        </button>
      </div>
    </div>
  );
}

function UploadNotesContent({ onClose, onAddResource, onShowToast }) {
  const [title, setTitle] = useState('Module 4.3 — Karmic Debt Remedies & Element 4/9 Notes');
  const [batchCode, setBatchCode] = useState('BATCH M-04');
  const [category, setCategory] = useState('Lecture Notes');
  const [description, setDescription] = useState(
    'Annotated lecture summary covering 13/4, 14/5, 16/7, and 19/1 calculations with case charts.'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddResource({
      title: title.trim(),
      batchCode,
      category,
      format: 'PDF',
      sizeLabel: '3.4 MB',
      description: description.trim(),
    });
    onShowToast(`Published "${title.trim()}" to ${batchCode} Library.`);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit}>
      <ModalHeader
        kicker="Resources & Library Repository"
        title="Upload Lecture Notes"
        onClose={onClose}
      />

      <div className="space-y-4">
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1">
            Document Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1">
              Target Cohort
            </label>
            <select
              value={batchCode}
              onChange={(e) => setBatchCode(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="BATCH M-04">BATCH M-04 (Numerology Masters)</option>
              <option value="BATCH P-02">BATCH P-02 (Palmistry)</option>
              <option value="BATCH F-08">BATCH F-08 (Foundation)</option>
              <option value="ALL BATCHES">ALL BATCHES</option>
            </select>
          </div>
          <div>
            <label className="block font-label-sm text-on-surface-variant mb-1">
              Material Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="Lecture Notes">Lecture Notes</option>
              <option value="Lo Shu Charts">Lo Shu Charts</option>
              <option value="Palmistry Plates">Palmistry Plates</option>
              <option value="Reference Texts">Reference Texts</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1">
            Notes Summary for Scholars
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label-sm cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-sm font-semibold cursor-pointer"
        >
          Publish to Cohort
        </button>
      </div>
    </form>
  );
}

function RosterCheckContent({ roster, onToggleAttendance, onClose, onShowToast }) {
  const m04Scholars = roster.filter((s) => s.batchCode === 'BATCH M-04');
  const presentCount = m04Scholars.filter((s) => s.presentToday).length;

  return (
    <div>
      <ModalHeader
        kicker="Batch M-04 · Pre-Session Verification"
        title="Scholar Roster Check"
        onClose={onClose}
      />

      <p className="font-body-sm text-on-surface-variant mb-4 tabular-nums">
        Verified {presentCount} of {m04Scholars.length} sample roster scholars (46 total expected
        in Room #Vedic-Live-04).
      </p>

      <div className="space-y-2 mb-5">
        {m04Scholars.map((s) => (
          <div
            key={s.id}
            className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-surface-container-low border border-outline-variant"
          >
            <div>
              <p className="font-label-lg text-on-surface">{s.name}</p>
              <p className="font-label-sm text-on-surface-variant tabular-nums">
                {s.rollNo} · {s.attendancePercent}% overall attendance
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleAttendance(s.id)}
              className={`px-3 py-1.5 rounded-lg font-label-sm font-semibold cursor-pointer ${
                s.presentToday
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container border border-outline-variant text-on-surface-variant'
              }`}
            >
              {s.presentToday ? 'Present' : 'Absent'}
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            onShowToast('Batch M-04 attendance register saved.');
            onClose();
          }}
          className="px-5 py-2 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
        >
          Confirm Roster
        </button>
      </div>
    </div>
  );
}

function ConvocationFormContent({ onClose, onShowToast }) {
  const [nominee1, setNominee1] = useState('Aarav Upadhyay (Batch M-03 · 99.2%)');
  const [nominee2, setNominee2] = useState('Nandini Kulkarni (Batch P-01 · 98.4%)');
  const [nominee3, setNominee3] = useState('Siddharth Joshi (Batch M-03 · 97.8%)');
  const [remarks, setRemarks] = useState(
    'Verified practical Lo Shu chart thesis and Hastrekha ink-stamp portfolio for 22nd Convocation Gold Medal honors.'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onShowToast('Gold Medalist Nominee list submitted to AIIOOS Academic Council.');
    onClose();
  };

  return (
    <form onSubmit={handleSubmit}>
      <ModalHeader
        kicker="22nd Convocation Day · Due Oct 31"
        title="Gold Medalist Nominees Submission"
        onClose={onClose}
      />

      <div className="space-y-3">
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1">
            1st Rank Gold Medal Nominee
          </label>
          <input
            type="text"
            value={nominee1}
            onChange={(e) => setNominee1(e.target.value)}
            className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface"
          />
        </div>
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1">
            2nd Rank Honorarium Nominee
          </label>
          <input
            type="text"
            value={nominee2}
            onChange={(e) => setNominee2(e.target.value)}
            className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface"
          />
        </div>
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1">
            3rd Rank Merit Nominee
          </label>
          <input
            type="text"
            value={nominee3}
            onChange={(e) => setNominee3(e.target.value)}
            className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface"
          />
        </div>
        <div>
          <label className="block font-label-sm text-on-surface-variant mb-1">
            Faculty Endorsement Remarks
          </label>
          <textarea
            rows={2}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface"
          />
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label-sm cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
        >
          Submit to Academic Council
        </button>
      </div>
    </form>
  );
}

function HonorariumSlipContent({ onClose, onShowToast }) {
  return (
    <div>
      <ModalHeader
        kicker="Central Accounts AIIOOS · Cycle Sep–Oct"
        title="Faculty Honorarium Statement"
        onClose={onClose}
      />

      <div className="rounded-xl bg-surface-cream border border-outline-variant p-5 space-y-3">
        <div className="flex flex-wrap justify-between gap-2 text-body-sm">
          <span className="text-on-surface-variant">Faculty Member</span>
          <span className="font-semibold text-on-surface">
            Acharya Nawal Kishore Ji (AIIOOS-FAC-014)
          </span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 text-body-sm">
          <span className="text-on-surface-variant">Department</span>
          <span className="font-semibold text-on-surface">Numerology &amp; Palmistry</span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 text-body-sm tabular-nums">
          <span className="text-on-surface-variant">Lecture Credits Logged</span>
          <span className="font-semibold text-on-surface">32 Sessions (M-04, P-02, F-08)</span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 text-body-sm tabular-nums">
          <span className="text-on-surface-variant">Practical Chart Evaluations</span>
          <span className="font-semibold text-on-surface">42 Reviewed</span>
        </div>
        <div className="pt-3 border-t border-outline-variant flex flex-wrap justify-between items-center gap-2">
          <span className="font-label-lg text-on-surface">Disbursement Status</span>
          <span className="font-label-lg text-primary font-bold">Processed · Oct 28</span>
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label-sm cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            onShowToast('Honorarium statement (Sep–Oct) downloaded.');
            onClose();
          }}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">download</span>
          <span>Download Statement</span>
        </button>
      </div>
    </div>
  );
}

function PalmImpressionContent({ doubt, onReplyDoubt, onClose, onShowToast }) {
  const [zoomed, setZoomed] = useState(false);
  const [verdict, setVerdict] = useState(
    'Confirmed: Secondary branch rises from Heart Line under Saturn mount toward Jupiter border—classic compassionate leadership and emotional balance.'
  );

  return (
    <div>
      <ModalHeader
        kicker={`${doubt.studentName} · ${doubt.batchCode}`}
        title="High-Resolution Right Palm Impression"
        onClose={onClose}
      />

      <div className="rounded-xl bg-surface-cream border border-outline-variant p-4 mb-4 flex flex-col items-center">
        <div className="flex flex-wrap items-center justify-between gap-2 w-full mb-2">
          <span className="font-label-sm text-on-surface-variant">
            Subject Age 34 · Ink Impression Scan
          </span>
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="text-label-sm text-primary font-semibold hover:underline cursor-pointer"
          >
            {zoomed ? 'Reset Zoom (1x)' : 'Inspect Saturn Mount (1.5x)'}
          </button>
        </div>

        <div className="w-full h-56 rounded-lg bg-surface-container-lowest border border-outline-variant flex items-center justify-center overflow-hidden">
          <svg
            viewBox="0 0 260 220"
            className={`h-full transition-transform duration-200 ${
              zoomed ? 'scale-125 translate-y-2' : 'scale-100'
            }`}
            aria-label="Hastrekha Palm Mount and Heart Line Schematic"
          >
            <path
              d="M80,200 C65,165 62,125 68,90 L64,45 C64,37 76,37 77,45 L83,85 L94,28 C96,20 108,21 107,30 L103,82 L120,20 C122,12 135,13 134,22 L128,84 L147,30 C150,22 162,25 159,34 L147,96 L176,82 C185,78 190,89 181,96 L154,132 C156,162 145,186 132,200 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-on-surface/50"
            />
            <path d="M72,102 Q105,94 146,108" fill="none" stroke="#e5bf5b" strokeWidth="2.5" />
            <path
              d="M95,97 Q114,88 134,94"
              fill="none"
              stroke="#d6ae52"
              strokeWidth="2"
              strokeDasharray="3 2"
            />
            <path d="M75,118 Q112,124 142,118" fill="none" stroke="#c99762" strokeWidth="1.8" />
            <path d="M140,120 Q118,145 122,190" fill="none" stroke="#b7ac99" strokeWidth="1.8" />
            <circle cx="114" cy="94" r="10" fill="none" stroke="#e5bf5b" strokeWidth="1.5" />
            <text x="86" y="76" fontSize="8" fill="#e5bf5b" fontWeight="600">
              Saturn Mount Overlap
            </text>
          </svg>
        </div>
      </div>

      <div className="mb-4">
        <label className="block font-label-sm text-on-surface-variant mb-1">
          Faculty Verification Note
        </label>
        <textarea
          rows={3}
          value={verdict}
          onChange={(e) => setVerdict(e.target.value)}
          className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface"
        />
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label-sm cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            onReplyDoubt(doubt.id, verdict, 'text');
            onShowToast(`Sent Hastrekha verification to ${doubt.studentName}.`);
            onClose();
          }}
          className="px-5 py-2 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
        >
          Send Verification Reading
        </button>
      </div>
    </div>
  );
}

function EvaluationLedgerContent({
  submissions,
  onApproveSubmission,
  onCompleteSubmission,
  onClose,
}) {
  const [filter, setFilter] = useState('all');
  const list = submissions.filter((s) =>
    filter === 'all' ? true : filter === 'pending' ? s.status === 'pending' : s.status !== 'pending'
  );

  return (
    <div>
      <ModalHeader
        kicker="AIIOOS Practical Certification"
        title="Institutional Evaluation Ledger"
        onClose={onClose}
      />

      <div className="flex items-center gap-1 bg-surface-container-low border border-outline-variant p-1 rounded-lg w-fit mb-4">
        {['all', 'pending', 'reviewed'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3 py-1 rounded-md font-label-sm capitalize cursor-pointer ${
              filter === tab
                ? 'bg-primary text-on-primary font-semibold'
                : 'text-on-surface-variant'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-3 mb-5">
        {list.map((sub) => (
          <div
            key={sub.id}
            className="p-4 rounded-lg bg-surface-cream border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2 font-label-sm">
                <span className="font-bold text-primary">{sub.referenceTag}</span>
                <span className="text-on-surface-variant">· {sub.batchCode}</span>
              </div>
              <p className="font-label-lg text-on-surface mt-0.5">{sub.title}</p>
              <p className="font-body-sm text-on-surface-variant">
                {sub.submittedBy} · {sub.formatLabel}
              </p>
            </div>
            <div className="shrink-0">
              {sub.status === 'pending' ? (
                <button
                  type="button"
                  onClick={() =>
                    sub.accentTone === 'primary'
                      ? onApproveSubmission(sub.id)
                      : onCompleteSubmission(sub.id)
                  }
                  className="px-3.5 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
                >
                  {sub.accentTone === 'primary' ? 'Approve (Grade A+)' : 'Mark Completed'}
                </button>
              ) : (
                <span className="font-label-sm font-semibold text-primary">
                  {sub.status === 'approved'
                    ? `Approved (${sub.grade || 'A+'})`
                    : sub.status === 'completed'
                    ? 'Completed'
                    : 'Re-scan Requested'}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label-sm cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
}

function BatchActionContent({ batch, onClose, onShowToast }) {
  const [note, setNote] = useState(
    batch.primaryActionType === 'assign-test'
      ? 'Complete Lo Shu Grid Compatibility Sheet for Birth Years 1984–1996.'
      : batch.primaryActionType === 'grade-studies'
      ? 'Review and sanction pending Hastrekha mount case studies.'
      : 'Release Week 4 Mulank–Bhagyank Workbook to cohort.'
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onShowToast(`${batch.primaryActionLabel} dispatched to ${batch.code}.`);
        onClose();
      }}
    >
      <ModalHeader
        kicker={`${batch.code} · ${batch.scheduleLabel}`}
        title={batch.primaryActionLabel}
        onClose={onClose}
      />
      <p className="font-body-sm text-on-surface-variant mb-3">
        Cohort: <span className="font-semibold text-on-surface">{batch.title}</span> (
        {batch.scholarCount} Scholars)
      </p>
      <textarea
        rows={3}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface mb-4"
      />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label-sm cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
        >
          Confirm Action
        </button>
      </div>
    </form>
  );
}

function InfoModalContent({ topic, onClose, onShowToast }) {
  const [ticketMsg, setTicketMsg] = useState('');

  if (topic === 'support') {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onShowToast('Support Desk request logged with Studio Operations.');
          onClose();
        }}
      >
        <ModalHeader
          kicker="AIIOOS Faculty Operations"
          title="Faculty Support Desk"
          onClose={onClose}
        />
        <p className="font-body-sm text-on-surface-variant mb-3">
          Request audio/document-cam calibration, cohort roster updates, or exam council assistance.
        </p>
        <textarea
          rows={4}
          required
          value={ticketMsg}
          onChange={(e) => setTicketMsg(e.target.value)}
          placeholder="Describe how the Studio & Academic Operations desk can assist..."
          className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface mb-4"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label-sm cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
          >
            Submit Request
          </button>
        </div>
      </form>
    );
  }

  const copyMap = {
    profile: {
      kicker: 'Faculty Credentials · ID: AIIOOS-FAC-014',
      title: 'Acharya Nawal Kishore Ji',
      body: 'Senior Acharya in the Department of Numerology & Palmistry at All India Institute of Occult Science. Teaching 4 active cohorts (184 enrolled scholars) across Masters Numerology (M-04), Advanced Palmistry (P-02), Foundation Astro-Numerology (F-08), and Weekend Remedies Seminar (W-01).',
    },
    handbook: {
      kicker: 'Session 2025–26 · Official Pedagogical Standard',
      title: 'Faculty Academic Handbook',
      body: 'All India Institute of Occult Science faculty uphold Maharishi Parashara standards: (1) Every live session begins with a 5-minute previous module recap, (2) Practical Lo Shu & Hastrekha submissions require written pedagogical annotations within 72 hours, and (3) Remedies must emphasize ethical, non-superstitious guidance.',
    },
    regulations: {
      kicker: 'ISO 9001:2015 Academic Governance',
      title: 'Academic Regulations',
      body: 'Scholars must maintain at least 80% live attendance and complete all practical chart submissions before eligibility for final certification viva and Convocation honors.',
    },
    privacy: {
      kicker: 'Ethical Confidentiality Code',
      title: 'Privacy & Ethics',
      body: 'All scholar birth charts, personal dates, and hand impression scans submitted inside AIIOOS classrooms are strictly confidential teaching records and must never be shared outside the institutional portal.',
    },
  };

  const info = copyMap[topic] || copyMap.handbook;

  return (
    <div>
      <ModalHeader kicker={info.kicker} title={info.title} onClose={onClose} />
      <p className="font-body-md text-on-surface leading-relaxed mb-5">{info.body}</p>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2 rounded-lg bg-primary text-on-primary font-label-sm font-semibold cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { CoursesBatchesView } from  '../components/EduicatorsComponents/CoursesBatchesView';
import { DashboardContent } from '../components/EduicatorsComponents/DashboardContent';
import { Footer } from '../components/EduicatorsComponents/Footer';
import { Header } from '../components/EduicatorsComponents/Header';
import { NoticeBoardView } from '../components/EduicatorsComponents/NoticeBoardView';
import { PortalModals } from '../components/EduicatorsComponents/PortalModals';
import { ResourcesLibraryView } from '../components/EduicatorsComponents/ResourcesLibraryView';
import { ScheduleView } from '../components/EduicatorsComponents/ScheduleView';
import {
  INITIAL_BATCHES,
  INITIAL_DOUBTS,
  INITIAL_NOTICES,
  INITIAL_RESOURCES,
  INITIAL_ROSTER,
  INITIAL_SUBMISSIONS,
  SCHEDULE_SESSIONS,
} from '../data/eduicator/portalData';

export function EducatorPortalPage() {
  const [activeRoute, setActiveRoute] = useState('dashboard');
  const [isDark, setIsDark] = useState(true);

  const [batches, setBatches] = useState(INITIAL_BATCHES);
  const [selectedBatchId, setSelectedBatchId] = useState('batch-m04');
  const [roster, setRoster] = useState(INITIAL_ROSTER);
  const [doubts, setDoubts] = useState(INITIAL_DOUBTS);
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS);
  const [resources, setResources] = useState(INITIAL_RESOURCES);

  const [modal, setModal] = useState({ type: 'none' });
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [isDark]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg) => setToastMessage(msg);

  const handleManageBatch = (batchId) => {
    setSelectedBatchId(batchId);
    setActiveRoute('my-courses-batches');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAttendance = (scholarId) => {
    setRoster((prev) =>
      prev.map((s) => (s.id === scholarId ? { ...s, presentToday: !s.presentToday } : s))
    );
  };

  const handleToggleModuleComplete = (batchId, moduleId) => {
    setBatches((prev) =>
      prev.map((b) => {
        if (b.id !== batchId) return b;
        const updatedModules = b.modules.map((m) =>
          m.id === moduleId ? { ...m, completed: !m.completed } : m
        );
        const completedDelta =
          updatedModules.filter((m) => m.completed).length -
          b.modules.filter((m) => m.completed).length;
        const nextCompleted = Math.min(
          b.totalLessons,
          Math.max(0, b.lessonsCompleted + completedDelta)
        );
        return {
          ...b,
          modules: updatedModules,
          lessonsCompleted: nextCompleted,
          completionPercent: Math.round((nextCompleted / b.totalLessons) * 100),
        };
      })
    );
  };

  const handleMarkAllDoubtsAddressed = () => {
    setDoubts((prev) => prev.map((d) => ({ ...d, addressed: true })));
    showToast('All pending student doubts marked as addressed.');
  };

  const handleReplyDoubt = (doubtId, replyText, replyType) => {
    setDoubts((prev) =>
      prev.map((d) =>
        d.id === doubtId ? { ...d, addressed: true, replyText, replyType } : d
      )
    );
    showToast(
      replyType === 'voice' ? 'Voice note reply dispatched to scholar.' : 'Reply sent to scholar.'
    );
  };

  const handleApproveSubmission = (submissionId) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId ? { ...s, status: 'approved', grade: 'Grade A+' } : s
      )
    );
    showToast('Chart submission approved with Grade A+.');
  };

  const handleCompleteSubmission = (submissionId) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === submissionId ? { ...s, status: 'completed' } : s))
    );
    showToast('Palm impression evaluation marked completed.');
  };

  const handleAnnotateSubmission = (submissionId, annotation) => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === submissionId ? { ...s, annotation } : s))
    );
    showToast('Faculty annotation saved to evaluation ledger.');
  };

  const handleRequestRescan = (submissionId, reason) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? { ...s, status: 'rescan-requested', annotation: `Re-scan note: ${reason}` }
          : s
      )
    );
    showToast('Re-scan request sent to scholar.');
  };

  const handleAddResource = (resource) => {
    const newItem = {
      ...resource,
      id: `res-${Date.now()}`,
      downloads: 0,
      updatedAt: 'Published Just Now',
    };
    setResources((prev) => [newItem, ...prev]);
  };

  const handleDownloadResource = (resourceId) => {
    const target = resources.find((r) => r.id === resourceId);
    setResources((prev) =>
      prev.map((r) => (r.id === resourceId ? { ...r, downloads: r.downloads + 1 } : r))
    );
    if (target) {
      showToast(`Downloaded "${target.title}".`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface transition-colors">
      <Header
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenProfileModal={() => setModal({ type: 'info', topic: 'profile' })}
      />

      {/* Main Content Blueprint Viewport */}
      <main className="w-full pt-[112px] sm:pt-[122px] pb-6 bg-surface flex-1 max-w-7xl mx-auto px-4 sm:px-6">
        {activeRoute === 'dashboard' && (
          <DashboardContent
            batches={batches}
            doubts={doubts}
            submissions={submissions}
            sessions={SCHEDULE_SESSIONS}
            onNavigate={setActiveRoute}
            onManageBatch={handleManageBatch}
            onOpenUploadNotes={() => setModal({ type: 'upload-notes' })}
            onOpenHostPortal={(session) => setModal({ type: 'host-portal', session })}
            onOpenRosterCheck={() => setModal({ type: 'roster-check' })}
            onOpenConvocationForm={() => setModal({ type: 'convocation-form' })}
            onOpenHonorariumSlip={() => setModal({ type: 'honorarium-slip' })}
            onOpenBatchAction={(batch) => setModal({ type: 'batch-action', batch })}
            onMarkAllDoubtsAddressed={handleMarkAllDoubtsAddressed}
            onReplyDoubt={handleReplyDoubt}
            onOpenPalmImpression={(doubt) => setModal({ type: 'palm-impression', doubt })}
            onApproveSubmission={handleApproveSubmission}
            onCompleteSubmission={handleCompleteSubmission}
            onAnnotateSubmission={handleAnnotateSubmission}
            onRequestRescan={handleRequestRescan}
            onOpenEvaluationLedger={() => setModal({ type: 'evaluation-ledger' })}
            onOpenInfoModal={(topic) => setModal({ type: 'info', topic })}
          />
        )}

        {activeRoute === 'my-courses-batches' && (
          <CoursesBatchesView
            batches={batches}
            roster={roster}
            selectedBatchId={selectedBatchId}
            onSelectBatch={setSelectedBatchId}
            onToggleAttendance={handleToggleAttendance}
            onToggleModuleComplete={handleToggleModuleComplete}
            onOpenBatchAction={(batch) => setModal({ type: 'batch-action', batch })}
          />
        )}

        {activeRoute === 'schedule' && (
          <ScheduleView
            sessions={SCHEDULE_SESSIONS}
            onOpenHostPortal={(session) => setModal({ type: 'host-portal', session })}
            onOpenRosterCheck={() => setModal({ type: 'roster-check' })}
          />
        )}

        {activeRoute === 'resources-library' && (
          <ResourcesLibraryView
            resources={resources}
            onOpenUploadNotes={() => setModal({ type: 'upload-notes' })}
            onDownloadResource={handleDownloadResource}
            onOpenHandbook={() => setModal({ type: 'info', topic: 'handbook' })}
          />
        )}

        {activeRoute === 'notice-board' && (
          <NoticeBoardView
            notices={INITIAL_NOTICES}
            onOpenConvocationForm={() => setModal({ type: 'convocation-form' })}
            onOpenHonorariumSlip={() => setModal({ type: 'honorarium-slip' })}
            onOpenInfoModal={(topic) => setModal({ type: 'info', topic })}
          />
        )}
      </main>

      <Footer onOpenInfoModal={(topic) => setModal({ type: 'info', topic })} />

      <PortalModals
        modal={modal}
        onClose={() => setModal({ type: 'none' })}
        roster={roster}
        onToggleAttendance={handleToggleAttendance}
        submissions={submissions}
        onApproveSubmission={handleApproveSubmission}
        onCompleteSubmission={handleCompleteSubmission}
        onAddResource={handleAddResource}
        onReplyDoubt={handleReplyDoubt}
        onShowToast={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-[calc(100vw-2rem)] bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-xl border border-primary/35 flex items-center gap-2 text-body-sm font-medium"
        >
          <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

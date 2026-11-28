import { useEffect, useState } from 'react';
import { AdmissionsDeskCard } from '../components/AdminComponents/AdmissionsDeskCard';
import { AuditLogsModal } from '../components/AdminComponents/AuditLogsModal';
import { BroadcastModal } from '../components/AdminComponents/BroadcastModal';
import { CertificationLedgerTable } from '../components/AdminComponents/CertificationLedgerTable';
import { CohortDirectoryModal } from '../components/AdminComponents/CohortDirectoryModal';
import { ConvocationShowcase } from '../components/AdminComponents/ConvocationShowcase';
import { Footer } from '../components/AdminComponents/Footer';
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_CANDIDATES,
  INITIAL_COHORTS,
  INITIAL_CREDENTIALS,
  INITIAL_NOTICES,
} from '../data/admin/governanceData.js';
import { GovernanceMetaStrip } from '../components/AdminComponents/GovernanceMetaStrip';
import { KpiGrid } from '../components/AdminComponents/KpiGrid';
import { Navbar } from '../components/AdminComponents/Navbar';
import { OccultDisciplinesCard } from '../components/AdminComponents/OccultDisciplinesCard';
import { SecondaryPortalViews } from '../components/AdminComponents/SecondaryPortalViews';
import { ToastBanner } from '../components/AdminComponents/ToastBanner';

export function GovernanceDashboardPage() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portal-theme');
    return saved ? saved === 'dark' : true;
  });

  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [pendingCount, setPendingCount] = useState(18);
  const [credentials, setCredentials] = useState(INITIAL_CREDENTIALS);
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

  const [broadcastModalOpen, setBroadcastModalOpen] = useState(false);
  const [cohortDirectoryOpen, setCohortDirectoryOpen] = useState(false);
  const [auditLogsOpen, setAuditLogsOpen] = useState(false);
  const [policyTopic, setPolicyTopic] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone });
  };

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      window.localStorage.setItem('portal-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      window.localStorage.setItem('portal-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const triggerTextDownload = (filename, content, mimeType = 'text/plain') => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportAuditSheet = () => {
    const csvRows = [
      'Credential ID,Candidate Name,Specialization,Status,Merit Level',
      ...credentials.map(
        (c) =>
          `"${c.credentialId}","${c.candidateName}","${c.specialization}","${
            c.status === 'conferred' ? 'Conferred & Sealed' : 'Pending Registrar Sign'
          }","${c.meritLevel}"`
      ),
    ].join('\n');

    triggerTextDownload('AIIOS_Institutional_Master_Ledger.csv', csvRows, 'text/csv');
    showToast('Exported Institutional Master Ledger (AIIOS_Institutional_Master_Ledger.csv).');
  };

  const handleAuthorizeCandidate = (id) => {
    const target = candidates.find((c) => c.id === id);
    if (!target) return;

    const generatedRoll = `OC-${8842 + Math.floor(Math.random() * 140)}`;
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'approved', rollNo: generatedRoll } : c))
    );
    setPendingCount((prev) => Math.max(0, prev - 1));
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: 'Just now',
        actor: 'Registrar Desk (2FA)',
        action: `Issued Roll Number ${generatedRoll} to ${target.name}`,
        reference: `#DL-REG-${generatedRoll}`,
        status: 'Verified',
      },
      ...prev,
    ]);
    showToast(`Authorized ${target.name} and issued Roll No. ${generatedRoll}.`);
  };

  const handleRejectCandidate = (id) => {
    const target = candidates.find((c) => c.id === id);
    if (!target) return;
    setCandidates((prev) => prev.map((c) => (c.id === id ? { ...c, status: 'rejected' } : c)));
    setPendingCount((prev) => Math.max(0, prev - 1));
    showToast(`Marked application for ${target.name} as declined.`, 'warning');
  };

  const handleVerifyOtp = (id) => {
    const target = candidates.find((c) => c.id === id);
    if (!target) return;
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'pending_auth' } : c))
    );
    showToast(`OTP verified for ${target.name}. Ready for final Roll Number issuance.`, 'info');
  };

  const handleSignCredential = (credentialId) => {
    const target = credentials.find((r) => r.credentialId === credentialId);
    setCredentials((prev) =>
      prev.map((r) => (r.credentialId === credentialId ? { ...r, status: 'conferred' } : r))
    );
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: 'Just now',
        actor: 'Registrar Sign-Off',
        action: `Digitally sealed credential ${credentialId}`,
        reference: credentialId,
        status: 'Verified',
      },
      ...prev,
    ]);
    if (target) {
      showToast(`Registrar digital seal applied to ${target.candidateName} (${credentialId}).`);
    }
  };

  const handleBatchSignOff = () => {
    const pendingIds = credentials
      .filter((r) => r.status === 'pending_sign')
      .map((r) => r.credentialId);
    if (pendingIds.length === 0) return;

    setCredentials((prev) => prev.map((r) => ({ ...r, status: 'conferred' })));
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: 'Just now',
        actor: 'Registrar Batch Seal',
        action: `Conferred & sealed ${pendingIds.length} pending 22nd Convocation credentials`,
        reference: 'AIIOS-2025-C22',
        status: 'Verified',
      },
      ...prev,
    ]);
    showToast(`Batch signed off ${pendingIds.length} pending convocation credentials.`);
  };

  const handleDownloadCertificate = (record) => {
    const certSummary = [
      'ALL INDIA INSTITUTE OF OCCULT SCIENCE — HOLOGRAM CERTIFICATE LEDGER',
      `Credential ID: ${record.credentialId}`,
      `Candidate Name: ${record.candidateName}`,
      `Specialization: ${record.specialization}`,
      `Advisor / Batch: ${record.advisorOrBatch}`,
      `Merit Level: ${record.meritLevel}`,
      'Verification Status: Conferred & Digitally Sealed (Govt. NCT Delhi Ref #DL-REG-2002-8812)',
    ].join('\n');

    triggerTextDownload(`${record.credentialId}_Hologram_Record.txt`, certSummary);
    showToast(`Downloaded verified credential record for ${record.candidateName}.`);
  };

  const handleTransmitBroadcast = (notice) => {
    setNotices((prev) => [notice, ...prev]);
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: 'Just now',
        actor: 'Central Broadcast',
        action: `Transmitted "${notice.title}" to ${notice.estimatedReach}`,
        reference: 'VIDYA-PUSH',
        status: 'Recorded',
      },
      ...prev,
    ]);
    showToast(`Notification transmitted via WhatsApp and Push Service (${notice.estimatedReach}).`);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <Navbar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      <main className="w-full pt-24 sm:pt-28 bg-surface flex-1 max-w-7xl mx-auto px-4 sm:px-6">
        {activeNav === 'dashboard' ? (
          <div className="flex flex-col w-full">
            <GovernanceMetaStrip
              onOpenBroadcast={() => setBroadcastModalOpen(true)}
              onExportAuditSheet={handleExportAuditSheet}
            />

            <KpiGrid pendingAdmissionsCount={pendingCount} activeBatchCount={36} />

            <ConvocationShowcase />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col">
                <OccultDisciplinesCard
                  cohorts={INITIAL_COHORTS}
                  onViewAllCohorts={() => setCohortDirectoryOpen(true)}
                  onActionToast={(msg) => showToast(msg, 'info')}
                />
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <AdmissionsDeskCard
                  candidates={candidates}
                  pendingCount={pendingCount}
                  onAuthorize={handleAuthorizeCandidate}
                  onReject={handleRejectCandidate}
                  onVerifyOtp={handleVerifyOtp}
                  onOpenBatchLogs={() => setAuditLogsOpen(true)}
                />
              </div>
            </div>

            <CertificationLedgerTable
              records={credentials}
              onSignRecord={handleSignCredential}
              onBatchSignOff={handleBatchSignOff}
              onDownloadCertificate={handleDownloadCertificate}
            />
          </div>
        ) : (
          <SecondaryPortalViews
            activeNav={activeNav}
            cohorts={INITIAL_COHORTS}
            notices={notices}
            onBackToDashboard={() => setActiveNav('dashboard')}
            onOpenBroadcast={() => setBroadcastModalOpen(true)}
            onToast={(msg) => showToast(msg, 'info')}
          />
        )}
      </main>

      <Footer onOpenPolicyInfo={setPolicyTopic} />

      <BroadcastModal
        isOpen={broadcastModalOpen}
        onClose={() => setBroadcastModalOpen(false)}
        onTransmit={handleTransmitBroadcast}
      />

      <CohortDirectoryModal
        isOpen={cohortDirectoryOpen}
        cohorts={INITIAL_COHORTS}
        onClose={() => setCohortDirectoryOpen(false)}
      />

      <AuditLogsModal
        isOpen={auditLogsOpen}
        logs={auditLogs}
        onClose={() => setAuditLogsOpen(false)}
        onExportAuditSheet={handleExportAuditSheet}
      />

      {policyTopic && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPolicyTopic(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-xl max-w-lg w-full p-6 shadow-2xl border border-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-outline-variant">
              <h3 className="text-lg font-semibold text-on-surface">
                {policyTopic === 'regulations' && 'Academic Regulations & Accreditation'}
                {policyTopic === 'help' && 'Registrar & Student Help Desk'}
                {policyTopic === 'privacy' && 'Institutional Privacy & Scholarly Ethics'}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyTopic(null)}
                aria-label="Close information dialog"
                className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {policyTopic === 'regulations' &&
                'All India Institute of Occult Science operates under ISO 9001:2015 academic governance and Govt. NCT of Delhi Registration #DL-REG-2002-8812. Degrees require minimum 80% Vidya attendance and viva-voce clearance.'}
              {policyTopic === 'help' &&
                'Central Registrar Help Desk is active Monday–Saturday, 10:00 AM to 6:30 PM IST for OTP verification issues, batch transfers, and convocation hologram ledger inquiries.'}
              {policyTopic === 'privacy' &&
                'Scholar phone records, Aadhaar KYC tokens, and consultation case-studies are encrypted in accordance with institutional confidentiality and traditional Jyotish ethics.'}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyTopic(null)}
                className="px-4 py-2 rounded-lg bg-primary-container hover:brightness-105 text-on-primary-container text-xs font-semibold cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastBanner
        message={toast?.message ?? null}
        tone={toast?.tone}
        onDismiss={() => setToast(null)}
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Mail,
  Mic,
  MicOff,
  Phone,
  Play,
  Radio,
  ShieldCheck,
  Video,
  VideoOff,
  X,
} from 'lucide-react';
import { CONVOCATION_GALLERY_ITEMS, PORTAL_IMAGES, STUDENT_PROFILE } from '../../data/student/portalData';
import { downloadStudyMaterialFile } from '../../utils/downloads';
import { KundaliCalculator } from './KundaliCalculator';
import { ResilientImage } from './ResilientImage';

export function PortalModals({
  activeModal,
  onClose,
  courses,
  selectedCourseId,
  selectedMaterial,
  onToggleModule,
  onNotify,
}) {
  const [micEnabled, setMicEnabled] = useState(false);
  const [camEnabled, setCamEnabled] = useState(true);
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    'Acharya Nitin Ji: Pranam scholars! Keep your D-9 Navamsha charts open for Guru Gochar comparison.',
  ]);

  const [certName, setCertName] = useState(STUDENT_PROFILE.name);
  const [certFather, setCertFather] = useState(STUDENT_PROFILE.fatherName);
  const [sashSize, setSashSize] = useState('Medium (68 in)');
  const [certConfirmed, setCertConfirmed] = useState(false);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const activeCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const currentModule =
    activeCourse.modules.find((m) => !m.completed) || activeCourse.modules[activeCourse.modules.length - 1];

  const handleSendRoomChat = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatMessages((prev) => [...prev, `${STUDENT_PROFILE.name}: ${trimmed}`]);
    setChatInput('');
  };

  const handleConfirmCert = (e) => {
    e.preventDefault();
    setCertConfirmed(true);
    onNotify('Convocation certificate data and stole sizing verified for Batch 2023–2024.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/30 dark:border-[#e5c158]/25 shadow-2xl text-[#1f1a12] dark:text-[#f5f0e3]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#fcf9f2]/95 dark:bg-[#13110c]/95 backdrop-blur-md border-b border-[#9a7215]/20 dark:border-[#e5c158]/15">
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
            {activeModal === 'live-room' && 'Live Gurukul Classroom · Room #4'}
            {activeModal === 'kundali-calculator' && 'Interactive Vedic Kundali & D-9 Practice Tool'}
            {activeModal === 'verify-certificate' && '22nd Grand Convocation · Certificate Verification'}
            {activeModal === 'past-gallery' && 'Past Institutional Convocation Gallery'}
            {activeModal === 'course-player' && activeCourse.title}
            {activeModal === 'resource-preview' && (selectedMaterial?.title || 'Study Material Abstract')}
            {activeModal === 'ethics-charter' && 'Institutional Code of Occult Ethics (2024 Edition)'}
            {activeModal === 'academic-regulations' && 'Academic Regulations & Examination Guidelines'}
            {activeModal === 'help-desk' && 'Academic Help Desk & Registrar Directory'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-[#f4eee0] dark:bg-[#231f16] hover:bg-[#ebe1cb] dark:hover:bg-[#2d271c] text-[#1f1a12] dark:text-[#e5c158] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {activeModal === 'kundali-calculator' && <KundaliCalculator />}

          {activeModal === 'live-room' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="aspect-video rounded-xl bg-[#13110c] relative overflow-hidden border border-[#e5c158]/25 flex flex-col items-center justify-center p-6 text-center text-[#f5f0e3]">
                  <ResilientImage
                    src={PORTAL_IMAGES.vedicKundali}
                    alt="Kundali lecture desk stream"
                    className="absolute inset-0 w-full h-full object-cover opacity-25"
                  />
                  <div className="relative z-10 max-w-md">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e5c158] uppercase tracking-wider">
                      <Radio className="w-4 h-4" aria-hidden="true" />
                      Today · 6:30 PM – 8:00 PM IST
                    </span>
                    <h3 className="font-serif text-2xl font-semibold mt-2">
                      Kundali Making &amp; Planetary Transitions
                    </h3>
                    <p className="text-sm text-[#d6ccb4] mt-1">
                      Mentor: Acharya Nitin Ji · Batch A2 · Room #4
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setMicEnabled((p) => !p)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                          micEnabled ? 'bg-[#e5c158] text-[#17130a]' : 'bg-white/10 text-white'
                        }`}
                      >
                        {micEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                        {micEnabled ? 'Mic Unmuted' : 'Mic Muted'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCamEnabled((p) => !p)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                          camEnabled ? 'bg-[#e5c158] text-[#17130a]' : 'bg-white/10 text-white'
                        }`}
                      >
                        {camEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                        {camEnabled ? 'Camera Ready' : 'Camera Off'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAttendanceMarked(true);
                          onNotify('Live attendance marked for Room #4 (Acharya Nitin Ji).');
                        }}
                        className="px-4 py-2 rounded-lg bg-[#e5c158] text-[#17130a] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {attendanceMarked ? 'Attendance Logged' : 'Mark Attendance'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col rounded-xl bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/20 dark:border-[#e5c158]/20 p-4 h-full">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158] mb-3">
                  Classroom Q&amp;A Thread
                </h4>
                <div className="flex-1 space-y-2.5 overflow-y-auto max-h-60 text-xs mb-3">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/15 dark:border-[#e5c158]/15"
                    >
                      {msg}
                    </div>
                  ))}
                </div>
                <form onSubmit={handleSendRoomChat} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask Acharya ji..."
                    className="flex-1 h-9 px-3 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-xs outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 h-9 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold cursor-pointer"
                  >
                    Send
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeModal === 'verify-certificate' && (
            <form onSubmit={handleConfirmCert} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 space-y-4">
                <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] leading-relaxed">
                  Verify how your name and scholar credentials will appear on the embossed ISO 9001:2015 Convocation Certificate for Batch 2023–2024.
                </p>
                <div>
                  <label htmlFor="cert-name" className="text-xs font-bold block mb-1">
                    Scholar Full Legal Name
                  </label>
                  <input
                    id="cert-name"
                    type="text"
                    required
                    value={certName}
                    onChange={(e) => setCertName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cert-father" className="text-xs font-bold block mb-1">
                    Father’s / Guardian’s Name
                  </label>
                  <input
                    id="cert-father"
                    type="text"
                    required
                    value={certFather}
                    onChange={(e) => setCertFather(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cert-sash" className="text-xs font-bold block mb-1">
                    Convocation Sash &amp; Stole Measurement
                  </label>
                  <select
                    id="cert-sash"
                    value={sashSize}
                    onChange={(e) => setSashSize(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-sm"
                  >
                    <option>Small (64 in)</option>
                    <option>Medium (68 in)</option>
                    <option>Large (72 in)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#e5c158] text-[#17130a] text-sm font-bold hover:bg-[#efd072] cursor-pointer"
                >
                  {certConfirmed ? 'Verification Saved' : 'Confirm Certificate & Sash Details'}
                </button>
              </div>

              <div className="md:col-span-5 p-5 rounded-xl bg-[#13110c] text-[#f5f0e3] border border-[#e5c158]/40 text-center">
                <ResilientImage
                  src={PORTAL_IMAGES.convocationSeal}
                  alt="ISO 9001:2015 Convocation Seal"
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-3 border border-[#e5c158]/60"
                />
                <div className="text-[11px] uppercase tracking-widest text-[#e5c158] font-bold">
                  Certificate Preview · {STUDENT_PROFILE.scholarId}
                </div>
                <h3 className="font-serif text-2xl font-semibold mt-2">{certName}</h3>
                <p className="text-xs text-[#d6ccb4] mt-1">S/O {certFather}</p>
                <div className="mt-4 pt-3 border-t border-[#e5c158]/20 text-xs text-[#d6ccb4]">
                  Master in Vedic Astrology (Jyotish Acharya)
                  <div className="text-[#e5c158] font-semibold mt-1">Stole: {sashSize}</div>
                </div>
              </div>
            </form>
          )}

          {activeModal === 'past-gallery' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CONVOCATION_GALLERY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl overflow-hidden bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/20 dark:border-[#e5c158]/20"
                >
                  <div className="h-44 overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.caption}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
                      {item.year}
                    </span>
                    <p className="text-sm font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1">
                      {item.caption}
                    </p>
                    <p className="text-xs text-[#665a43] dark:text-[#b9ae95] mt-1.5">
                      {item.honorees}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeModal === 'course-player' && (
            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-gradient-to-br from-[#13110c] to-[#231e13] text-[#f5f0e3] border border-[#e5c158]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#e5c158]">
                    Module {currentModule.number} · {currentModule.sanskritRef}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold mt-1">{currentModule.title}</h3>
                  <p className="text-sm text-[#d6ccb4] mt-1">{currentModule.summary}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleModule(activeCourse.id, currentModule.id);
                      onNotify(
                        currentModule.completed
                          ? `Marked Module ${currentModule.number} incomplete.`
                          : `Completed Module ${currentModule.number}: ${currentModule.title}.`
                      );
                    }}
                    className="px-4 py-2.5 rounded-lg bg-[#e5c158] text-[#17130a] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    {currentModule.completed ? 'Completed (Toggle)' : 'Mark Module Complete'}
                  </button>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold mb-2">Key Learning Takeaways</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {currentModule.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="p-3 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/15 dark:border-[#e5c158]/15 text-xs font-medium"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeModal === 'resource-preview' && selectedMaterial && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#665a43] dark:text-[#b9ae95]">
                <span>{selectedMaterial.author}</span>
                <span className="font-mono tabular-nums">
                  {selectedMaterial.pagesOrItems} · {selectedMaterial.sizeLabel}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#1f1a12] dark:text-[#d6ccb4]">
                {selectedMaterial.excerpt}
              </p>
              <div className="pt-3 border-t border-[#9a7215]/15 dark:border-[#e5c158]/15 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    downloadStudyMaterialFile(selectedMaterial);
                    onNotify(`Downloaded ${selectedMaterial.title}.`);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Study Pack
                </button>
              </div>
            </div>
          )}

          {activeModal === 'ethics-charter' && (
            <div className="space-y-4 text-sm leading-relaxed text-[#665a43] dark:text-[#d6ccb4]">
              <div className="flex items-center gap-2 text-[#9a7215] dark:text-[#e5c158] font-bold">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                <span>Pledge of Compassionate &amp; Ethical Practice</span>
              </div>
              <p>
                1. <strong className="text-[#1f1a12] dark:text-[#f5f0e3]">Non-Fear-Mongering Guidance:</strong> Scholars shall never induce anxiety, fatalism, or superstition regarding planetary doshas, Rahu Kaal, or Dasha transitions.
              </p>
              <p>
                2. <strong className="text-[#1f1a12] dark:text-[#f5f0e3]">Strict Confidentiality:</strong> All natal birth data, Kundali charts, and residential Vastu floor plans shared during practicum remain strictly private.
              </p>
              <p>
                3. <strong className="text-[#1f1a12] dark:text-[#f5f0e3]">Measured Remedial Ethics:</strong> Remedies (Mantra, Dana, Ratna) must prioritize accessible spiritual discipline and architectural balance over commercial upselling.
              </p>
            </div>
          )}

          {activeModal === 'academic-regulations' && (
            <div className="space-y-3 text-sm leading-relaxed text-[#665a43] dark:text-[#d6ccb4]">
              <div className="flex items-center gap-2 text-[#9a7215] dark:text-[#e5c158] font-bold">
                <Award className="w-5 h-5" aria-hidden="true" />
                <span>ISO 9001:2015 Examination &amp; Attendance Criteria</span>
              </div>
              <p>
                • Minimum 75% combined attendance across live sessions and verified recorded backups is mandatory for Semester II practical viva eligibility.
              </p>
              <p>
                • Scholarly thesis submissions require 3 anonymized chart evaluations (D-1, D-9, D-10) or 2 gridded Vastu diagnostic floor plans.
              </p>
            </div>
          )}

          {activeModal === 'help-desk' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/20 dark:border-[#e5c158]/20">
                <div className="flex items-center gap-2 font-bold text-[#9a7215] dark:text-[#e5c158] mb-1">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Registrar &amp; Academic Desk
                </div>
                <p className="font-mono text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums">+91 98112 00000</p>
                <p className="font-mono text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums">011-4560000</p>
                <p className="text-xs text-[#665a43] dark:text-[#b9ae95] mt-1">
                  Mon – Sat · 10:00 AM to 6:30 PM IST
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/20 dark:border-[#e5c158]/20">
                <div className="flex items-center gap-2 font-bold text-[#9a7215] dark:text-[#e5c158] mb-1">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Official Correspondence
                </div>
                <p className="font-mono text-xs text-[#1f1a12] dark:text-[#f5f0e3]">support@occultscience.in</p>
                <p className="font-mono text-xs text-[#1f1a12] dark:text-[#f5f0e3] mt-0.5">
                  convocation@occultscience.in
                </p>
                <p className="text-xs text-[#665a43] dark:text-[#b9ae95] mt-1">
                  Average response within 4 working hours.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  Calendar,
  ChevronRight,
  Compass,
  Database,
  Download,
  FileText,
  Flame,
  GraduationCap,
  Headphones,
  Library,
  Mail,
  Phone,
  PlayCircle,
  Quote,
  Radio,
  ShieldCheck,
  UserCheck,
  Video,
} from 'lucide-react';
import {
  CITY_MUHURTA_DATA,
  PORTAL_IMAGES,
  SCHEDULE_SESSIONS,
  STUDENT_PROFILE,
  STUDY_MATERIALS,
} from '../../data/student/portalData';
import { downloadCourseNotesFile, downloadMonthlyScheduleICS, downloadStudyMaterialFile } from '../../utils/downloads';
import { ResilientImage } from './ResilientImage';

export function DashboardView({
  courses,
  onNavigate,
  onOpenModal,
  onSubmitTicket,
  lastSubmittedTicket,
  onNotify,
}) {
  const [selectedCity, setSelectedCity] = useState('New Delhi');
  const [queryCourse, setQueryCourse] = useState('Master in Vedic Astrology (A2)');
  const [queryText, setQueryText] = useState('');
  const [queryError, setQueryError] = useState('');

  const muhurta = CITY_MUHURTA_DATA[selectedCity] || CITY_MUHURTA_DATA['New Delhi'];
  const featuredMaterials = STUDY_MATERIALS.slice(0, 3);
  const upcomingThree = SCHEDULE_SESSIONS.slice(0, 3);

  const jyotishCourse = courses[0];
  const jyotishCompleted = jyotishCourse.modules.filter((m) => m.completed).length;
  const jyotishPercent = Math.round((jyotishCompleted / jyotishCourse.modules.length) * 100);

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    const trimmed = queryText.trim();
    if (trimmed.length < 8) {
      setQueryError('Please describe your scholarly doubt (at least 8 characters).');
      return;
    }
    setQueryError('');
    const ticket = onSubmitTicket(queryCourse, trimmed);
    setQueryText('');
    onNotify(`Query submitted to ${ticket.assignedFaculty}. Ticket #${ticket.id} logged.`);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Vedic Welcome & Spiritual Benediction Banner */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#ffffff] via-[#faf4e6] to-[#f2e8cf] dark:from-[#1b1811] dark:via-[#17140e] dark:to-[#231e13] border border-[#9a7215]/25 dark:border-[#e5c158]/20 p-5 sm:p-7 shadow-sm dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] mb-6">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-[#e5c158]/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-48 h-48 rounded-full bg-[#9a7215]/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#665a43] dark:text-[#b9ae95]">
              <span className="font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
                Enrolled Scholar
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                ID: <strong className="text-[#1f1a12] dark:text-[#f5f0e3] font-mono">{STUDENT_PROFILE.scholarId}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9a7215] dark:text-[#e5c158] font-semibold">
                Batch: {STUDENT_PROFILE.batchLabel}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] tracking-tight mt-0.5">
              Namaste, <em className="italic text-[#9a7215] dark:text-[#e5c158]">{STUDENT_PROFILE.name}!</em>
            </h1>

            <p className="text-sm sm:text-base text-[#665a43] dark:text-[#d6ccb4] max-w-2xl leading-relaxed">
              Welcome back to your sacred learning portal. Today brings auspicious planetary alignments for deepening your chart synthesis.
            </p>

            {/* Spiritual Quote from Gurudev Shrie Kashyap */}
            <div className="mt-2 p-3.5 rounded-lg bg-white/85 dark:bg-[#13110c]/85 border border-[#9a7215]/25 dark:border-[#e5c158]/20 flex items-start gap-3">
              <Quote className="w-5 h-5 text-[#9a7215] dark:text-[#e5c158] shrink-0 mt-0.5" aria-hidden="true" />
              <blockquote className="text-sm sm:text-[15px] italic text-[#1f1a12] dark:text-[#ede4cf] font-serif leading-relaxed">
                “True Occult Science is not mere prediction of the inevitable, but illumination of the soul through conscious alignment with universal cosmic rhythm.”
                <footer className="not-italic text-xs text-[#9a7215] dark:text-[#e5c158] font-sans font-semibold mt-1">
                  — Gurudev Shrie Kashyap, Founder &amp; Chairman
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Right Transit & Panchang Focus Card */}
          <div className="flex flex-col gap-2.5 shrink-0 lg:w-80">
            <div className="p-4 rounded-xl bg-white dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/25 shadow-sm flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#f4eee0] dark:bg-[#231f16] border border-[#9a7215]/20 dark:border-[#e5c158]/25 flex items-center justify-center text-[#9a7215] dark:text-[#e5c158] shrink-0">
                <BookOpenCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#665a43] dark:text-[#b9ae95] uppercase tracking-wider">
                  Current Transit Focus
                </div>
                <div className="text-sm sm:text-[15px] font-bold text-[#1f1a12] dark:text-[#f5f0e3] mt-0.5">
                  Guru Gochar in Taurus (Vrishabha)
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[#f4eee0] dark:bg-[#13110c] text-xs text-[#665a43] dark:text-[#d6ccb4] border border-[#9a7215]/20 dark:border-[#e5c158]/20">
              <span>Panchang: {muhurta.tithi}</span>
              <span className="text-[#9a7215] dark:text-[#e5c158] font-semibold whitespace-nowrap">
                {muhurta.nakshatra}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Overview Grid (4 Cards) */}
      <section aria-label="Academic Progress Overview" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* 1. Active Curriculum */}
        <button
          type="button"
          onClick={() => onNavigate('my-courses-batches')}
          className="text-left p-5 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm hover:border-[#9a7215]/45 dark:hover:border-[#e5c158]/45 transition-colors relative overflow-hidden group cursor-pointer flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-[#665a43] dark:text-[#b9ae95] uppercase tracking-wider">
                Active Curriculum
              </span>
              <div className="w-8 h-8 rounded-lg bg-[#f4eee0] dark:bg-[#231f16] text-[#9a7215] dark:text-[#e5c158] flex items-center justify-center">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
            <div className="font-serif text-4xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums">
              0{courses.length}
            </div>
            <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-1">
              Master in Vedic Jyotish &amp; Diploma Vastu Shastra
            </p>
          </div>
          <div className="mt-3 pt-2 flex items-center gap-1 text-xs font-semibold text-[#9a7215] dark:text-[#e5c158] group-hover:translate-x-1 transition-transform">
            <span>View Batch Timelines</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
        </button>

        {/* 2. Upcoming Live Class (Gold Accent Highlighted Card) */}
        <div className="p-5 rounded-xl bg-gradient-to-br from-[#8c6b17] via-[#75570f] to-[#4e3807] dark:from-[#2b2414] dark:via-[#221c10] dark:to-[#17130a] text-white dark:text-[#f5f0e3] shadow-md border border-[#e5c158]/40 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fff3cd] dark:text-[#e5c158] tabular-nums">
                <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                Today · 6:30 PM IST
              </span>
              <Video className="w-4 h-4 text-[#fff3cd]/80 dark:text-[#e5c158]/80" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-xl font-semibold text-white tracking-tight">
              Kundali &amp; Transitions
            </h2>
            <p className="text-sm text-[#fff3cd]/90 dark:text-[#d6ccb4] mt-0.5">
              Faculty: Acharya Nitin Ji (Room #4)
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('live-room')}
            className="mt-4 w-full py-2.5 px-4 rounded-lg bg-[#e5c158] text-[#17130a] text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:bg-[#efd072] transition-colors active:scale-[0.98] cursor-pointer"
          >
            <Radio className="w-4 h-4" aria-hidden="true" />
            Join Live Class
          </button>
        </div>

        {/* 3. Attendance Rate with SVG Donut Ring */}
        <button
          type="button"
          onClick={() => onNavigate('schedule')}
          className="text-left p-5 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm hover:border-[#9a7215]/45 dark:hover:border-[#e5c158]/45 transition-colors flex items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-[#665a43] dark:text-[#b9ae95] uppercase tracking-wider">
              Attendance Rate
            </span>
            <div className="font-serif text-4xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1 tabular-nums">
              94%
            </div>
            <span className="text-sm text-[#9a7215] dark:text-[#e5c158] font-semibold mt-0.5 tabular-nums">
              {STUDENT_PROFILE.attendanceAttended} of {STUDENT_PROFILE.attendanceTotal} Sessions
            </span>
            <span className="text-xs text-[#665a43] dark:text-[#b9ae95] mt-0.5">
              Exam eligibility secured
            </span>
          </div>
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
              <path
                className="text-[#f4eee0] dark:text-[#2a2519]"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
              />
              <path
                className="text-[#9a7215] dark:text-[#e5c158]"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeDasharray="94, 100"
                strokeLinecap="round"
                strokeWidth="3.5"
              />
            </svg>
            <UserCheck className="w-5 h-5 text-[#9a7215] dark:text-[#e5c158] absolute" aria-hidden="true" />
          </div>
        </button>

        {/* 4. Certificate Track */}
        <div className="p-5 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-[#665a43] dark:text-[#b9ae95] uppercase tracking-wider">
                Certificate Track
              </span>
              <span className="text-xs text-[#9a7215] dark:text-[#e5c158] font-bold">
                {STUDENT_PROFILE.semester}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-4xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums">
                {jyotishPercent}%
              </span>
              <span className="text-sm text-[#665a43] dark:text-[#d6ccb4]">Completed</span>
            </div>
            <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-0.5">
              Master in Vedic Astrology
            </p>
          </div>
          <div className="mt-3">
            <div className="w-full bg-[#f4eee0] dark:bg-[#2a2519] rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#9a7215] dark:bg-[#e5c158] h-2 rounded-full transition-all duration-300"
                style={{ width: `${jyotishPercent}%` }}
              />
            </div>
            <span className="text-xs text-[#9a7215] dark:text-[#e5c158] block mt-1.5 font-semibold">
              Eligible for Convocation {STUDENT_PROFILE.convocationYear}
            </span>
          </div>
        </div>
      </section>

      {/* Main Work Area: 2 Columns (8 Left, 4 Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* LEFT COLUMN (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Convocation & Institutional Felicitations Banner */}
          <section className="relative rounded-xl overflow-hidden shadow-md bg-[#16130d] border border-[#e5c158]/30 text-[#f5f0e3]">
            <ResilientImage
              src={PORTAL_IMAGES.convocationStage}
              alt="Grand ceremonial stage of All India Institute of Occult Science convocation ceremony"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#13110c] via-[#13110c]/90 to-[#13110c]/55" />
            <div className="relative z-10 p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 text-[#e5c158] text-xs font-bold uppercase tracking-wider mb-1.5">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>22nd Grand Institutional Convocation</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#f5f0e3] tracking-tight leading-snug">
                  Honoring Excellence in <em className="italic text-[#e5c158]">Occult Sciences</em>
                </h2>
                <p className="text-sm text-[#d6ccb4] mt-1.5 leading-relaxed">
                  Final verification open for Batch 2023–2024 certificates under the benign presence of Gurudev Shrie Kashyap. Confirm your convocation sash and stole measurements.
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => onOpenModal('verify-certificate')}
                    className="px-4 py-2.5 rounded-lg bg-[#e5c158] text-[#17130a] text-sm font-bold hover:bg-[#efd072] transition-colors shadow cursor-pointer whitespace-nowrap"
                  >
                    Verify Certificate Data
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('past-gallery')}
                    className="px-4 py-2.5 rounded-lg bg-white/5 text-[#e5c158] hover:bg-white/10 text-sm font-semibold transition-colors border border-[#e5c158]/35 cursor-pointer whitespace-nowrap"
                  >
                    View Past Gallery
                  </button>
                </div>
              </div>

              {/* Convocation Seal Badge */}
              <div className="shrink-0 flex flex-col items-center justify-center p-4 rounded-xl bg-[#1b1811]/85 backdrop-blur-md text-center w-44 border border-[#e5c158]/25">
                <ResilientImage
                  src={PORTAL_IMAGES.convocationSeal}
                  alt="Golden embossed ISO 9001:2015 seal of All India Institute of Occult Science"
                  fallbackLabel="ISO Seal"
                  className="w-16 h-16 rounded-full object-cover mb-2 shadow border border-[#e5c158]/60"
                />
                <span className="text-xs font-bold text-[#e5c158] uppercase tracking-wide">
                  ISO 9001:2015
                </span>
                <span className="text-[11px] text-[#d6ccb4] mt-0.5">
                  Govt. Recognized Certification
                </span>
              </div>
            </div>
          </section>

          {/* My Active Learning Courses */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
                  My Active Learning Courses
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('my-courses-batches')}
                className="text-sm text-[#9a7215] dark:text-[#e5c158] font-semibold hover:underline flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                Browse All Courses
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {courses.map((course) => {
              const completedCount = course.modules.filter((m) => m.completed).length;
              const progressPct = Math.round((completedCount / course.modules.length) * 100);
              const nextIncomplete = course.modules.find((m) => !m.completed);

              return (
                <article
                  key={course.id}
                  className="p-5 sm:p-6 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm hover:border-[#9a7215]/40 dark:hover:border-[#e5c158]/40 transition-colors flex flex-col md:flex-row gap-5 items-start"
                >
                  <div className="w-full md:w-56 h-40 rounded-lg overflow-hidden shrink-0 relative bg-[#f4eee0] dark:bg-[#231f16]">
                    <ResilientImage
                      src={course.image}
                      alt={course.imageAlt}
                      fallbackLabel={course.department}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded text-xs bg-[#13110c]/90 text-[#e5c158] font-bold backdrop-blur-sm border border-[#e5c158]/30">
                      {course.levelBadge}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
                          {course.department}
                        </span>
                        <span className="text-xs text-[#665a43] dark:text-[#b9ae95]">
                          {course.batch}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1f1a12] dark:text-[#f5f0e3]">
                        {course.title}
                      </h3>
                      <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-1 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    {/* Next Module Status Strip */}
                    <div className="mt-4 p-3 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/15 dark:border-[#e5c158]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <PlayCircle className="w-5 h-5 shrink-0 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#1f1a12] dark:text-[#f5f0e3] truncate">
                            {nextIncomplete
                              ? `Next Lecture: ${nextIncomplete.title}`
                              : 'All Modules Completed · Ready for Viva'}
                          </div>
                          <div className="text-[11px] text-[#665a43] dark:text-[#b9ae95] tabular-nums">
                            {nextIncomplete
                              ? `Module ${nextIncomplete.number} of ${course.modules.length} • ${nextIncomplete.duration}`
                              : `${course.modules.length} of ${course.modules.length} modules finished`}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenModal('course-player', { courseId: course.id })}
                          className="px-3.5 py-1.5 rounded-md bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold shadow-sm hover:bg-[#825e0f] dark:hover:bg-[#efd072] cursor-pointer whitespace-nowrap"
                        >
                          Resume
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            downloadCourseNotesFile(
                              course.title,
                              nextIncomplete ? nextIncomplete.title : course.nextLectureTitle,
                              course.instructor
                            );
                            onNotify(`Downloaded lecture notes for ${course.title}.`);
                          }}
                          title="Download Lecture Notes"
                          aria-label={`Download notes for ${course.title}`}
                          className="p-1.5 rounded-md bg-[#f4eee0] dark:bg-[#231f16] hover:bg-[#ebe1cb] dark:hover:bg-[#2d271c] text-[#665a43] dark:text-[#e5c158] border border-[#9a7215]/15 dark:border-[#e5c158]/20 cursor-pointer"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex-1 bg-[#f4eee0] dark:bg-[#2a2519] rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-[#9a7215] dark:bg-[#e5c158] h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#1f1a12] dark:text-[#e5c158] tabular-nums whitespace-nowrap">
                        {progressPct}% Complete
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Researched Study Materials */}
          <section className="p-5 sm:p-6 rounded-xl bg-[#f7f1e3] dark:bg-[#17140e] border border-[#9a7215]/20 dark:border-[#e5c158]/15 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <Library className="w-6 h-6 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
                  Researched Study Materials
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('resources-library')}
                className="text-xs font-semibold text-[#9a7215] dark:text-[#e5c158] hover:underline cursor-pointer"
              >
                Verified Institute Publications · View All
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {featuredMaterials.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 flex flex-col justify-between shadow-sm hover:-translate-y-0.5 transition-transform"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#f4eee0] dark:bg-[#231f16] text-[#9a7215] dark:text-[#e5c158] border border-[#9a7215]/15 dark:border-[#e5c158]/20 flex items-center justify-center mb-2.5">
                      {item.tone === 'primary' ? (
                        <FileText className="w-5 h-5" aria-hidden="true" />
                      ) : item.tone === 'secondary' ? (
                        <Database className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Compass className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenModal('resource-preview', { material: item })}
                      className="text-left font-bold text-sm text-[#1f1a12] dark:text-[#f5f0e3] hover:text-[#9a7215] dark:hover:text-[#e5c158] cursor-pointer"
                    >
                      {item.title}
                    </button>
                    <p className="text-[13px] text-[#665a43] dark:text-[#b9ae95] mt-1 leading-snug">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-2.5 flex items-center justify-between border-t border-[#9a7215]/15 dark:border-[#e5c158]/15">
                    <span className="text-xs text-[#665a43] dark:text-[#b9ae95] tabular-nums">
                      {item.sizeLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        downloadStudyMaterialFile(item);
                        onNotify(`Downloading ${item.title} (${item.sizeLabel}).`);
                      }}
                      className="text-xs text-[#9a7215] dark:text-[#e5c158] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      Download
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN (4 Cols) */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          {/* Today's Schedule & Upcoming Interactive Timeline */}
          <section className="p-5 sm:p-6 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                <h2 className="font-serif text-base font-bold text-[#1f1a12] dark:text-[#f5f0e3] uppercase tracking-wider">
                  Live Classes Schedule
                </h2>
              </div>
              <span className="text-xs font-bold text-[#9a7215] dark:text-[#e5c158]">Today</span>
            </div>

            <div className="relative flex flex-col gap-4 pl-5">
              <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-[#e8dec7] dark:bg-[#2d271c]" />
              {upcomingThree.map((session, idx) => {
                const isFirst = idx === 0;
                return (
                  <div key={session.id} className="relative flex items-start gap-3">
                    <div
                      className={`absolute -left-[20px] top-2 w-3 h-3 rounded-full ${
                        isFirst
                          ? 'bg-[#9a7215] dark:bg-[#e5c158] ring-4 ring-[#9a7215]/20 dark:ring-[#e5c158]/20'
                          : 'bg-[#d5c8ac] dark:bg-[#49402d]'
                      }`}
                    />
                    <div
                      className={`flex-1 p-3.5 rounded-lg border ${
                        isFirst
                          ? 'bg-[#faf6ec] dark:bg-[#231f16] border-[#9a7215]/25 dark:border-[#e5c158]/25'
                          : 'bg-white dark:bg-[#13110c] border-[#9a7215]/15 dark:border-[#e5c158]/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-bold tabular-nums ${
                            isFirst
                              ? 'text-[#9a7215] dark:text-[#e5c158]'
                              : 'text-[#665a43] dark:text-[#b9ae95]'
                          }`}
                        >
                          {isFirst ? session.timeRange : session.dateLabel}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            isFirst
                              ? 'bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a]'
                              : 'text-[#665a43] dark:text-[#9c9178]'
                          }`}
                        >
                          {session.statusTag}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#1f1a12] dark:text-[#f5f0e3] mt-1">
                        {session.title}
                      </h3>
                      <p className="text-[13px] text-[#665a43] dark:text-[#d6ccb4] mt-0.5">
                        Mentor: {session.mentor}
                      </p>
                      {isFirst ? (
                        <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => onOpenModal('live-room')}
                            className="px-3 py-1.5 rounded bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold hover:bg-[#825e0f] dark:hover:bg-[#efd072] cursor-pointer"
                          >
                            Direct Portal Room
                          </button>
                          <span className="text-[11px] text-[#665a43] dark:text-[#b9ae95] flex items-center gap-1">
                            <Video className="w-3.5 h-3.5" aria-hidden="true" />
                            Zoom Link Synced
                          </span>
                        </div>
                      ) : (
                        session.note && (
                          <span className="text-[11px] text-[#9a7215] dark:text-[#e5c158] font-semibold mt-1 inline-block">
                            {session.note}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                downloadMonthlyScheduleICS(SCHEDULE_SESSIONS);
                onNotify('Downloaded AIIOS_Live_Classes_Schedule.ics for your calendar.');
              }}
              className="w-full mt-4 py-2.5 px-4 rounded-lg bg-[#f4eee0] dark:bg-[#231f16] hover:bg-[#ebe1cb] dark:hover:bg-[#2d271c] text-[#1f1a12] dark:text-[#e5c158] text-xs font-semibold transition-colors flex items-center justify-center gap-2 border border-[#9a7215]/25 dark:border-[#e5c158]/25 cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Sync Full Month Calendar (.ics)
            </button>
          </section>

          {/* Daily Muhurta & Hora Widget */}
          <section className="p-5 sm:p-6 rounded-xl bg-[#faf6ec] dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/25 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                <h2 className="font-serif text-base font-bold text-[#1f1a12] dark:text-[#f5f0e3]">
                  Daily Muhurta &amp; Hora
                </h2>
              </div>
              <select
                aria-label="Select city for Muhurta ephemeris"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="text-xs bg-white dark:bg-[#231f16] text-[#9a7215] dark:text-[#e5c158] px-2.5 py-1 rounded font-bold border border-[#9a7215]/30 dark:border-[#e5c158]/30 outline-none cursor-pointer"
              >
                {Object.keys(CITY_MUHURTA_DATA).map((city) => (
                  <option key={city} value={city} className="bg-white dark:bg-[#1b1811] text-[#1f1a12] dark:text-[#f5f0e3]">
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2 text-xs sm:text-[13px]">
              <div className="flex items-center justify-between p-2.5 rounded-md bg-white dark:bg-[#13110c] border border-[#9a7215]/15 dark:border-[#e5c158]/10">
                <span className="text-[#665a43] dark:text-[#b9ae95]">Abhijit Muhurta</span>
                <span className="font-bold text-[#9a7215] dark:text-[#e5c158] tabular-nums font-mono">
                  {muhurta.abhijitMuhurta}
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-md bg-white dark:bg-[#13110c] border border-[#9a7215]/15 dark:border-[#e5c158]/10">
                <span className="text-[#665a43] dark:text-[#b9ae95]">Rahu Kaal (Inauspicious)</span>
                <span className="font-semibold text-[#ba1a1a] dark:text-[#ff857d] tabular-nums font-mono">
                  {muhurta.rahuKaal}
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-md bg-white dark:bg-[#13110c] border border-[#9a7215]/15 dark:border-[#e5c158]/10">
                <span className="text-[#665a43] dark:text-[#b9ae95]">Active Hora</span>
                <span className="font-bold text-[#9a7215] dark:text-[#e5c158]">{muhurta.activeHora}</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-md bg-white dark:bg-[#13110c] border border-[#9a7215]/15 dark:border-[#e5c158]/10">
                <span className="text-[#665a43] dark:text-[#b9ae95]">Moon Sign (Chandra)</span>
                <span className="font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">{muhurta.chandraRashi}</span>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-lg bg-[#f4eee0] dark:bg-[#231f16] text-center border border-[#9a7215]/20 dark:border-[#e5c158]/20">
              <span className="text-xs text-[#665a43] dark:text-[#b9ae95] block">
                Chart Practice Tool
              </span>
              <button
                type="button"
                onClick={() => onOpenModal('kundali-calculator')}
                className="text-xs text-[#9a7215] dark:text-[#e5c158] font-bold hover:underline mt-0.5 inline-flex items-center gap-1 cursor-pointer"
              >
                Open Interactive Kundali Calculator →
              </button>
            </div>
          </section>

          {/* Direct Faculty Mentor Query Form Card */}
          <section className="p-5 sm:p-6 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <Headphones className="w-5 h-5 text-[#9a7215] dark:text-[#e5c158] shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-base font-bold text-[#1f1a12] dark:text-[#f5f0e3]">
                  Ask Gurukul Faculty
                </h2>
                <p className="text-xs text-[#665a43] dark:text-[#b9ae95]">
                  Avg. reply time: 4 hours from assigned Acharya
                </p>
              </div>
            </div>

            <form className="flex flex-col gap-2.5" onSubmit={handleTicketSubmit}>
              <label htmlFor="faculty-course-select" className="text-xs font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
                Course Context
              </label>
              <select
                id="faculty-course-select"
                value={queryCourse}
                onChange={(e) => setQueryCourse(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-sm text-[#1f1a12] dark:text-[#f5f0e3] outline-none focus:ring-2 focus:ring-[#9a7215] dark:focus:ring-[#e5c158]"
              >
                <option className="dark:bg-[#1b1811]">Master in Vedic Astrology (A2)</option>
                <option className="dark:bg-[#1b1811]">Diploma in Vastu Shastra</option>
                <option className="dark:bg-[#1b1811]">Examination &amp; Convocation Cell</option>
              </select>

              <label htmlFor="faculty-doubt-text" className="text-xs font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-0.5">
                Doubt / Shanka
              </label>
              <textarea
                id="faculty-doubt-text"
                rows={3}
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Describe your doubt regarding charts, house lords, or remedial stones..."
                className="w-full p-2.5 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/20 text-sm text-[#1f1a12] dark:text-[#f5f0e3] placeholder:text-[#665a43]/60 dark:placeholder:text-[#b9ae95]/40 outline-none focus:ring-2 focus:ring-[#9a7215] dark:focus:ring-[#e5c158] resize-none"
              />
              {queryError && (
                <p className="text-xs text-[#ba1a1a] dark:text-[#ff857d] font-medium">{queryError}</p>
              )}

              <button
                type="submit"
                className="w-full mt-1 py-2.5 px-4 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold hover:bg-[#825e0f] dark:hover:bg-[#efd072] transition-colors shadow-sm cursor-pointer"
              >
                Submit Scholarly Query
              </button>
            </form>

            {lastSubmittedTicket && (
              <div className="mt-3 p-3 rounded-lg bg-[#faf6ec] dark:bg-[#13110c] border border-[#9a7215]/25 dark:border-[#e5c158]/25 text-xs">
                <div className="flex items-center justify-between font-bold text-[#9a7215] dark:text-[#e5c158]">
                  <span>Ticket #{lastSubmittedTicket.id} Logged</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('notice-board')}
                    className="underline cursor-pointer"
                  >
                    View Queue
                  </button>
                </div>
                <p className="text-[#665a43] dark:text-[#d6ccb4] mt-1 line-clamp-2">
                  Assigned to {lastSubmittedTicket.assignedFaculty} · {lastSubmittedTicket.status}
                </p>
              </div>
            )}
          </section>

          {/* Official Institute Helpdesk Contact */}
          <div className="p-4 rounded-xl bg-[#f4eee0] dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#9a7215]/15 dark:bg-[#e5c158]/15 text-[#9a7215] dark:text-[#e5c158] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-[#665a43] dark:text-[#b9ae95] font-bold">
                  Academic Help Desk
                </span>
                <span className="text-xs text-[#1f1a12] dark:text-[#f5f0e3] font-semibold tabular-nums">
                  +91 98112 00000 / 011-4560000
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal('help-desk')}
              aria-label="Open Help Desk email and support directory"
              className="p-2 rounded-full bg-white dark:bg-[#231f16] hover:bg-[#faf6ec] dark:hover:bg-[#2d271c] text-[#9a7215] dark:text-[#e5c158] border border-[#9a7215]/20 dark:border-[#e5c158]/25 cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>

      {/* Bottom Notification Bar for Institutional Guidelines & Ethics */}
      <section className="p-4 sm:p-5 rounded-xl bg-[#f4eee0] dark:bg-[#1b1811] border border-[#9a7215]/25 dark:border-[#e5c158]/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-[#9a7215] dark:text-[#e5c158] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-[#1f1a12] dark:text-[#f5f0e3]">
              Institutional Code of Occult Ethics (2024 Edition)
            </span>
            <span className="text-[13px] text-[#665a43] dark:text-[#d6ccb4]">
              All astrological consultations performed by scholars must adhere to non-fear mongering principles and ethical confidentiality.
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenModal('ethics-charter')}
          className="px-4 py-2 rounded-lg bg-white dark:bg-[#231f16] text-[#1f1a12] dark:text-[#e5c158] hover:bg-[#faf6ec] dark:hover:bg-[#2d271c] text-xs font-semibold shrink-0 shadow-sm border border-[#9a7215]/25 dark:border-[#e5c158]/30 cursor-pointer whitespace-nowrap"
        >
          Review Ethics Charter
        </button>
      </section>
    </div>
  );
}

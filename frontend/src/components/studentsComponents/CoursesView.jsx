import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Download,
  PlayCircle,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { ELECTIVE_COURSES } from '../../data/student/portalData';
import { downloadCourseNotesFile } from '../../utils/downloads';
import { ResilientImage } from './ResilientImage';

export function CoursesView({
  courses,
  onToggleModule,
  onOpenModal,
  onNotify,
}) {
  const [expandedCourseId, setExpandedCourseId] = useState(courses[0]?.id ?? '');
  const [requestedElectives, setRequestedElectives] = useState([]);

  const handleRequestSyllabus = (electiveId, title) => {
    if (!requestedElectives.includes(electiveId)) {
      setRequestedElectives((prev) => [...prev, electiveId]);
    }
    onNotify(`Counseling & syllabus packet requested for ${title}.`);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#9a7215]/20 dark:border-[#e5c158]/15 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
            Academic Curriculum &amp; Batch Tracker
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1">
            My Courses &amp; <em className="italic text-[#9a7215] dark:text-[#e5c158]">Batches</em>
          </h1>
          <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-1">
            Check off completed lectures to sync your Certificate Track progress, or launch any module player.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenModal('kundali-calculator')}
          className="px-4 py-2.5 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold hover:bg-[#825e0f] dark:hover:bg-[#efd072] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          Open Kundali Practice Tool
        </button>
      </div>

      {/* Enrolled Courses with Interactive Syllabus Checklists */}
      <div className="flex flex-col gap-6">
        {courses.map((course) => {
          const completedCount = course.modules.filter((m) => m.completed).length;
          const pct = Math.round((completedCount / course.modules.length) * 100);
          const isExpanded = expandedCourseId === course.id;

          return (
            <section
              key={course.id}
              className="rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm overflow-hidden"
            >
              <div className="p-5 sm:p-6 flex flex-col lg:flex-row gap-6">
                <div className="w-full lg:w-64 h-44 rounded-lg overflow-hidden shrink-0 relative bg-[#f4eee0] dark:bg-[#231f16]">
                  <ResilientImage
                    src={course.image}
                    alt={course.imageAlt}
                    fallbackLabel={course.department}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded text-xs bg-[#13110c]/90 text-[#e5c158] font-bold border border-[#e5c158]/30">
                    {course.levelBadge}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
                        {course.department}
                      </span>
                      <span className="text-[#665a43] dark:text-[#b9ae95] font-medium">
                        {course.batch}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1">
                      {course.title}
                    </h2>
                    <p className="text-sm text-[#665a43] dark:text-[#d6ccb4] mt-1.5 leading-relaxed">
                      {course.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#665a43] dark:text-[#b9ae95]">
                      <span className="inline-flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                        Faculty: <strong className="text-[#1f1a12] dark:text-[#f5f0e3]">{course.instructor}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                        {course.scheduleSummary}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#9a7215]/15 dark:border-[#e5c158]/15">
                    <div className="flex-1 max-w-md">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-semibold text-[#1f1a12] dark:text-[#f5f0e3] tabular-nums">
                          {completedCount} of {course.modules.length} Modules Completed
                        </span>
                        <span className="font-bold text-[#9a7215] dark:text-[#e5c158] tabular-nums">
                          {pct}%
                        </span>
                      </div>
                      <div className="w-full bg-[#f4eee0] dark:bg-[#2a2519] rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-[#9a7215] dark:bg-[#e5c158] h-2 rounded-full transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenModal('course-player', { courseId: course.id })}
                        className="px-4 py-2 rounded-lg bg-[#9a7215] dark:bg-[#e5c158] text-white dark:text-[#17130a] text-xs font-bold hover:bg-[#825e0f] dark:hover:bg-[#efd072] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <PlayCircle className="w-4 h-4" aria-hidden="true" />
                        Resume Player
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          downloadCourseNotesFile(course.title, course.nextLectureTitle, course.instructor);
                          onNotify(`Downloaded notes pack for ${course.title}.`);
                        }}
                        className="px-3.5 py-2 rounded-lg bg-[#f4eee0] dark:bg-[#231f16] text-[#1f1a12] dark:text-[#f5f0e3] text-xs font-semibold hover:bg-[#ebe1cb] dark:hover:bg-[#2d271c] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        Notes
                      </button>
                      <button
                        type="button"
                        onClick={() => setExpandedCourseId(isExpanded ? '' : course.id)}
                        className="px-3.5 py-2 rounded-lg border border-[#9a7215]/30 dark:border-[#e5c158]/30 text-xs font-semibold text-[#1f1a12] dark:text-[#e5c158] hover:bg-[#faf6ec] dark:hover:bg-[#231f16] cursor-pointer whitespace-nowrap"
                      >
                        {isExpanded ? 'Hide Syllabus' : `Syllabus (${course.modules.length})`}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-[#9a7215]/15 dark:border-[#e5c158]/15 bg-[#faf6ec] dark:bg-[#13110c] p-5 sm:p-6">
                  <h3 className="text-sm font-bold text-[#1f1a12] dark:text-[#f5f0e3] mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
                    Module-by-Module Curriculum Checklist
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {course.modules.map((mod) => (
                      <div
                        key={mod.id}
                        className="p-3 rounded-lg bg-white dark:bg-[#1b1811] border border-[#9a7215]/15 dark:border-[#e5c158]/15 flex items-start justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => onToggleModule(course.id, mod.id)}
                          aria-pressed={mod.completed}
                          className="flex items-start gap-2.5 text-left cursor-pointer flex-1"
                        >
                          {mod.completed ? (
                            <CheckCircle2
                              className="w-4 h-4 text-[#9a7215] dark:text-[#e5c158] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="w-4 h-4 text-[#665a43]/45 dark:text-[#b9ae95]/35 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <div
                              className={`text-xs font-semibold ${
                                mod.completed
                                  ? 'text-[#1f1a12] dark:text-[#f5f0e3]'
                                  : 'text-[#665a43] dark:text-[#d6ccb4]'
                              }`}
                            >
                              <span className="font-mono tabular-nums mr-1">
                                {String(mod.number).padStart(2, '0')}.
                              </span>
                              {mod.title}
                            </div>
                            <div className="text-[11px] text-[#665a43] dark:text-[#b9ae95] mt-0.5">
                              {mod.sanskritRef} · <span className="tabular-nums">{mod.duration}</span>
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenModal('course-player', { courseId: course.id })}
                          className="text-[11px] font-semibold text-[#9a7215] dark:text-[#e5c158] hover:underline shrink-0 cursor-pointer"
                        >
                          Open
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Upcoming Elective Specializations */}
      <section className="pt-2">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-[#9a7215] dark:text-[#e5c158]" aria-hidden="true" />
          <h2 className="font-serif text-2xl font-semibold text-[#1f1a12] dark:text-[#f5f0e3]">
            Recommended Elective Batches
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ELECTIVE_COURSES.map((el) => {
            const requested = requestedElectives.includes(el.id);
            return (
              <div
                key={el.id}
                className="p-5 rounded-xl bg-white dark:bg-[#1b1811] border border-[#9a7215]/20 dark:border-[#e5c158]/20 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#9a7215] dark:text-[#e5c158]">
                    <span>{el.department}</span>
                    <span>{el.level}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1f1a12] dark:text-[#f5f0e3] mt-1.5">
                    {el.title}
                  </h3>
                  <p className="text-xs text-[#665a43] dark:text-[#d6ccb4] mt-1.5 leading-relaxed">
                    {el.description}
                  </p>
                  <div className="mt-3 text-xs text-[#665a43] dark:text-[#b9ae95] space-y-1">
                    <div>Faculty: {el.faculty}</div>
                    <div>
                      {el.duration} · {el.nextBatch}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRequestSyllabus(el.id, el.title)}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    requested
                      ? 'bg-[#f4eee0] dark:bg-[#231f16] text-[#9a7215] dark:text-[#e5c158] border border-[#9a7215]/30 dark:border-[#e5c158]/35'
                      : 'bg-[#f4eee0] dark:bg-[#231f16] text-[#1f1a12] dark:text-[#f5f0e3] hover:bg-[#9a7215] hover:text-white dark:hover:bg-[#e5c158] dark:hover:text-[#17130a]'
                  }`}
                >
                  {requested ? 'Syllabus Packet Sent' : 'Request Batch Syllabus'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

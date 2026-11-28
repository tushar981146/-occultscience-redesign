import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Moon, Sun, X } from 'lucide-react';
import { CoursesView } from '../components/studentsComponents/CoursesView';
import { DashboardView } from '../components/studentsComponents/DashboardView';
import { Footer } from '../components/studentsComponents/Footer';
import { Header } from '../components/studentsComponents/Header';
import { NoticeBoardView } from '../components/studentsComponents/NoticeBoardView';
import { PortalModals } from '../components/studentsComponents/PortalModals';
import { ResourcesView } from '../components/studentsComponents/ResourcesView';
import { ScheduleView } from '../components/studentsComponents/ScheduleView';
import { INITIAL_COURSES, INITIAL_TICKETS } from '../data/student/portalData';

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark');
  }
  return true;
}

export function StudentPortalPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDark, setIsDark] = useState(getInitialTheme);
  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem('aiios_courses_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return INITIAL_COURSES;
  });

  const [tickets, setTickets] = useState(() => {
    try {
      const saved = localStorage.getItem('aiios_tickets_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return INITIAL_TICKETS;
  });

  const [lastSubmittedTicket, setLastSubmittedTicket] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [modalCourseId, setModalCourseId] = useState(undefined);
  const [modalMaterial, setModalMaterial] = useState(undefined);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.remove('dark');
      html.classList.add('light');
    }
    try {
      localStorage.setItem('aiios_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem('aiios_courses_v1', JSON.stringify(courses));
    } catch {
      // Ignore storage errors
    }
  }, [courses]);

  useEffect(() => {
    try {
      localStorage.setItem('aiios_tickets_v1', JSON.stringify(tickets));
    } catch {
      // Ignore storage errors
    }
  }, [tickets]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleOpenModal = useCallback((modal, payload) => {
    setModalCourseId(payload?.courseId);
    setModalMaterial(payload?.material);
    setActiveModal(modal);
  }, []);

  const handleToggleModule = useCallback((courseId, moduleId) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course;
        return {
          ...course,
          modules: course.modules.map((mod) =>
            mod.id === moduleId ? { ...mod, completed: !mod.completed } : mod
          ),
        };
      })
    );
  }, []);

  const handleSubmitTicket = useCallback((courseContext, question) => {
    const idNum = Math.floor(9900 + Math.random() * 900);
    const assignedFaculty = courseContext.includes('Vastu')
      ? 'Prof. Meenakshi Sundaram'
      : courseContext.includes('Convocation')
      ? 'Registrar Examination Cell'
      : 'Acharya Nitin Ji';

    const newTicket = {
      id: `AST-${idNum}`,
      courseContext,
      question,
      submittedAt: 'Just now',
      assignedFaculty,
      status: 'Pending Faculty Review',
    };

    setTickets((prev) => [newTicket, ...prev]);
    setLastSubmittedTicket(newTicket);
    return newTicket;
  }, []);

  const pendingTicketCount = tickets.filter((t) => t.status === 'Pending Faculty Review').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf9f2] dark:bg-[#13110c] text-[#1f1a12] dark:text-[#f5f0e3]">
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        pendingTicketCount={pendingTicketCount}
      />

      <main className="w-full pt-22 sm:pt-32 flex-1 max-w-7xl mx-auto px-4 sm:px-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            courses={courses}
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenModal={handleOpenModal}
            onSubmitTicket={handleSubmitTicket}
            lastSubmittedTicket={lastSubmittedTicket}
            onNotify={setToastMessage}
          />
        )}

        {activeTab === 'my-courses-batches' && (
          <CoursesView
            courses={courses}
            onToggleModule={handleToggleModule}
            onOpenModal={handleOpenModal}
            onNotify={setToastMessage}
          />
        )}

        {activeTab === 'schedule' && (
          <ScheduleView onOpenModal={handleOpenModal} onNotify={setToastMessage} />
        )}

        {activeTab === 'resources-library' && (
          <ResourcesView onOpenModal={handleOpenModal} onNotify={setToastMessage} />
        )}

        {activeTab === 'notice-board' && (
          <NoticeBoardView
            tickets={tickets}
            onSubmitTicket={handleSubmitTicket}
            onOpenModal={handleOpenModal}
            onNotify={setToastMessage}
          />
        )}
      </main>

      <Footer onOpenModal={handleOpenModal} />

      {/* Floating Desktop Quick Theme Switcher matching screenshot bottom-right pill */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center">
        <button
          type="button"
          onClick={handleToggleTheme}
          aria-label="Quick Theme Switcher"
          className="px-4 py-2.5 rounded-full bg-white dark:bg-[#1b1811] border border-[#9a7215]/35 dark:border-[#e5c158]/40 text-[#1f1a12] dark:text-[#e5c158] shadow-xl hover:scale-105 active:scale-95 transition-transform flex items-center gap-2 text-xs font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e5c158]"
        >
          {isDark ? (
            <>
              <Sun className="w-4 h-4 text-[#e5c158]" aria-hidden="true" />
              <span>Switch to Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-[#9a7215]" aria-hidden="true" />
              <span>Switch to Dark Mode</span>
            </>
          )}
        </button>
      </div>

      {/* Non-blocking Toast Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-md w-[calc(100%-2rem)] px-4 py-3 rounded-xl bg-[#13110c] dark:bg-[#231f16] text-[#f5f0e3] border border-[#e5c158]/45 shadow-2xl flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#e5c158] shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-[#f5f0e3]/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <PortalModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        courses={courses}
        selectedCourseId={modalCourseId}
        selectedMaterial={modalMaterial}
        onToggleModule={handleToggleModule}
        onNotify={setToastMessage}
      />
    </div>
  );
}

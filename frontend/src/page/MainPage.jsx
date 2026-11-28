import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { AboutSection } from '../components/dashboardComponents/AboutSection.jsx';
import { ContactSection } from '../components/dashboardComponents/ContactSection.jsx';
import { CourseModal } from '../components/dashboardComponents/CourseModal.jsx';
import { CoursesSection } from '../components/dashboardComponents/CoursesSection.jsx';
import { DemoAndReviews } from '../components/dashboardComponents/DemoAndReviews.jsx';
import { DemoBookingModal } from '../components/dashboardComponents/DemoBookingModal.jsx';
import { Footer } from '../components/dashboardComponents/Footer.jsx';
import { FounderSpotlight } from '../components/dashboardComponents/FounderSpotlight.jsx';
import { GallerySection } from '../components/dashboardComponents/GallerySection.jsx';
import { HeroSection } from '../components/dashboardComponents/HeroSection.jsx';
import { LibrarySection } from '../components/dashboardComponents/LibrarySection.jsx';
import { Navbar } from '../components/dashboardComponents/Navbar.jsx';
import { RoleAuthPortal } from '../components/dashboardComponents/RoleAuthPortal.jsx';
import { StatsAndNewsStrip } from '../components/dashboardComponents/StatsAndNewsStrip.jsx';
import { ToolsSection } from '../components/dashboardComponents/ToolsSection.jsx';

export default function MainPage() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('aiioos-theme');
    return saved ? saved === 'dark' : true;
  });

  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoCoursePrefill, setDemoCoursePrefill] = useState(undefined);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('aiioos-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const openDemoModal = (courseTitle) => {
    setDemoCoursePrefill(courseTitle);
    setDemoModalOpen(true);
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-surface-cream dark:bg-surface-obsidian text-on-surface dark:text-inverse-on-surface transition-colors duration-300">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 w-full pt-24 sm:pt-28">
        {currentPage === 'home' && (
          <div className="flex flex-col w-full">
            <HeroSection
              isDark={isDark}
              onToggleTheme={toggleTheme}
              onNavigate={navigateTo}
              onOpenDemoModal={() => openDemoModal()}
              onSelectCourse={setSelectedCourse}
            />
            <StatsAndNewsStrip />
            <RoleAuthPortal />
            <CoursesSection
              onSelectCourse={setSelectedCourse}
              onViewAll={() => navigateTo('courses')}
            />
            <FounderSpotlight />
            <GallerySection onViewFullGallery={() => navigateTo('gallery')} />
            <DemoAndReviews onReserveSeat={() => openDemoModal()} />
          </div>
        )}

        {currentPage === 'courses' && (
          <CoursesSection onSelectCourse={setSelectedCourse} showFilters />
        )}

        {currentPage === 'library' && <LibrarySection />}

        {currentPage === 'gallery' && <GallerySection fullMode />}

        {currentPage === 'tools' && <ToolsSection />}

        {currentPage === 'about' && <AboutSection />}

        {currentPage === 'contact-us' && <ContactSection />}

        {currentPage === 'portal-login' && (
          <RoleAuthPortal standalone />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <div className="hidden md:block fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border-2 border-accent-gold bg-surface-container-lowest/95 dark:bg-inverse-surface/95 text-primary dark:text-accent-gold shadow-2xl backdrop-blur hover:scale-105 active:scale-95 transition-all text-label-lg font-semibold"
        >
          {isDark ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
        </button>
      </div>

      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onBookDemo={(courseTitle) => openDemoModal(courseTitle)}
      />

      <DemoBookingModal
        isOpen={demoModalOpen}
        initialCourse={demoCoursePrefill}
        onClose={() => setDemoModalOpen(false)}
      />
    </div>
  );
}

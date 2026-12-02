import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { PAGE_META } from './data/siteData';
import { PageRoute } from './types/site';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { ContactPage } from './pages/ContactPage';

function resolveRouteFromLocation(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'about') return 'about';
  if (hash === 'courses') return 'courses';
  if (hash === 'contact') return 'contact';

  const path = window.location.pathname.replace(/^\/+/, '').toLowerCase();
  if (path === 'about') return 'about';
  if (path === 'courses') return 'courses';
  if (path === 'contact') return 'contact';

  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    resolveRouteFromLocation()
  );
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [preselectedCourse, setPreselectedCourse] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Sync browser back/forward navigation
  useEffect(() => {
    const handleHashOrPop = () => {
      setCurrentPage(resolveRouteFromLocation());
    };
    window.addEventListener('hashchange', handleHashOrPop);
    window.addEventListener('popstate', handleHashOrPop);
    return () => {
      window.removeEventListener('hashchange', handleHashOrPop);
      window.removeEventListener('popstate', handleHashOrPop);
    };
  }, []);

  // Update per-page SEO title, meta description, OpenGraph, and canonical URL
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', meta.description);
    updateMeta('meta[property="og:title"]', meta.title);
    updateMeta('meta[property="og:description"]', meta.description);
    updateMeta('meta[name="twitter:title"]', meta.title);
    updateMeta('meta[name="twitter:description"]', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        'href',
        `${window.location.origin}${meta.path}`
      );
    }
  }, [currentPage]);

  const navigateTo = (page: PageRoute, courseId?: string) => {
    setSelectedCourseId(courseId ?? null);
    if (page !== 'contact') {
      setPreselectedCourse(null);
    }

    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }

    setCurrentPage(page);

    if (!courseId) {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleEnquireCourse = (courseTitle: string) => {
    setPreselectedCourse(courseTitle);
    setSelectedCourseId(null);
    window.location.hash = '#/contact';
    setCurrentPage('contact');
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F8F6F0] text-[#10243A]">
        <LoadingScreen />
        <Navbar currentPage={currentPage} onNavigate={(page) => navigateTo(page)} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' ? (
                <HomePage onNavigate={navigateTo} />
              ) : null}
              {currentPage === 'about' ? (
                <AboutPage onNavigate={navigateTo} />
              ) : null}
              {currentPage === 'courses' ? (
                <CoursesPage
                  selectedCourseId={selectedCourseId}
                  onEnquireCourse={handleEnquireCourse}
                  onNavigate={(page) => navigateTo(page)}
                />
              ) : null}
              {currentPage === 'contact' ? (
                <ContactPage preselectedCourse={preselectedCourse} />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateTo} />
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}

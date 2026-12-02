import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types/site';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { page: PageRoute; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'about', label: 'About' },
  { page: 'courses', label: 'Courses' },
  { page: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled || currentPage !== 'home'
            ? 'border-b border-[#10243A]/10 bg-[#F8F6F0]/95 text-[#10243A] backdrop-blur-md'
            : 'border-b border-white/15 bg-[#10243A]/35 text-white backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-20 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="font-serif text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] sm:text-xl"
          >
            Learn English in London
          </a>

          {/* Zone 2: Primary Text Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.page === 'home' ? '#/' : `#/${item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.page);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] ${
                    isActive
                      ? 'opacity-100'
                      : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C5A46D]"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`hidden cursor-pointer px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] md:inline-flex ${
                scrolled || currentPage !== 'home'
                  ? 'bg-[#10243A] text-white hover:bg-[#315B85]'
                  : 'bg-[#C5A46D] text-[#10243A] hover:bg-[#d4b681]'
              }`}
            >
              Enquire Now
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 md:hidden"
          >
            <div
              className="fixed inset-0 bg-[#10243A]/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              initial={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-[#10243A] p-6 text-[#F8F6F0] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="font-serif text-lg font-semibold text-white">
                    Learn English in London
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center text-white/80 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-2">
                  {NAV_LINKS.map((item) => {
                    const isActive = currentPage === item.page;
                    return (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => handleNav(item.page)}
                        className={`flex min-h-[44px] cursor-pointer items-center justify-between border-b border-white/10 py-3 text-left font-serif text-xl transition-colors ${
                          isActive ? 'text-[#C5A46D]' : 'text-white/90 hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="font-sans text-xs tracking-widest text-[#C5A46D] uppercase">
                            Current
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="mb-4 text-xs leading-relaxed text-white/65">
                  Central London, United Kingdom
                </p>
                <button
                  type="button"
                  onClick={() => handleNav('contact')}
                  className="min-h-[44px] w-full cursor-pointer bg-[#C5A46D] px-6 py-3 text-sm font-semibold text-[#10243A] transition-colors hover:bg-[#d4b681]"
                >
                  Start Your Enquiry
                </button>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  MessageSquare,
} from 'lucide-react';
import {
  COURSES,
  FAQS,
  IMAGES,
  LEARNING_EXPERIENCE_STEPS,
  LONDON_PLACES,
  TESTIMONIAL_PLACEHOLDERS,
  TRUST_PILLARS,
  WHY_LEARN_POINTS,
} from '../data/siteData';
import { PageRoute } from '../types/site';
import { EditorialImage } from '../components/EditorialImage';
import { ImageReveal, Reveal, StaggerLine } from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (page: PageRoute, courseId?: string) => void;
}

const TRUST_ICONS = [Compass, MessageSquare, Globe];

export function HomePage({ onNavigate }: HomePageProps) {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const coursesRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const floatingCaptionY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const scrollToCourses = () => {
    coursesRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === 0 ? TESTIMONIAL_PLACEHOLDERS.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) =>
      prev === TESTIMONIAL_PLACEHOLDERS.length - 1 ? 0 : prev + 1
    );
  };

  const currentTestimonial = TESTIMONIAL_PLACEHOLDERS[activeTestimonial];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        aria-label="Hero introduction"
        className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#10243A] pt-20 text-white lg:min-h-[94vh]"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: heroImageY }}
          className="absolute inset-0 -top-10 -bottom-10"
        >
          <img
            src={IMAGES.heroLondonStreet}
            alt="Elegant Central London Georgian street in golden morning light"
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#10243A]/92 via-[#10243A]/72 to-[#10243A]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10243A]/80 via-transparent to-[#10243A]/45"
          />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <StaggerLine delay={0.05}>
                <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
                  Central London, United Kingdom · English Language Education
                </p>
              </StaggerLine>

              <StaggerLine delay={0.14}>
                <h1 className="mt-5 max-w-3xl font-serif text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.08] font-medium tracking-tight text-white">
                  Your English Journey Begins in London.
                </h1>
              </StaggerLine>

              <StaggerLine delay={0.22}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                  Build confidence, communicate naturally and unlock new opportunities through engaging English language learning.
                </p>
              </StaggerLine>

              <StaggerLine delay={0.3}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToCourses}
                    className="group inline-flex min-h-[48px] cursor-pointer items-center gap-3 bg-[#C5A46D] px-7 py-3.5 text-sm font-semibold text-[#10243A] transition-all duration-200 hover:bg-[#d6b782] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
                  >
                    <span>Explore Our Courses</span>
                    <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 border border-white/35 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </StaggerLine>
            </div>

            {/* Subtle Floating Editorial Caption */}
            <motion.aside
              style={shouldReduceMotion ? undefined : { y: floatingCaptionY }}
              className="hidden border-t border-[#C5A46D]/60 bg-[#10243A]/75 p-6 backdrop-blur-md lg:col-span-4 lg:block"
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
                Study Programmes
              </p>
              <p className="mt-2 font-serif text-lg leading-snug text-white">
                General English, Private Tuition, Group Classes &amp; Business Communication.
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs text-white/75">
                <span>Central London</span>
                <span>Enquiries Open</span>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* 2. TRUST & INTRODUCTION SECTION */}
      <section className="border-b border-[#10243A]/10 bg-[#F8F6F0] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                  Our Educational Perspective
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#10243A] sm:text-4xl lg:text-[2.75rem]">
                  More Than Learning English. Building Confidence.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed text-[#10243A]/80">
                  Clear, natural English shapes how comfortably you navigate everyday conversations, academic study, and professional collaboration. Our proposed programmes centre on practical fluency rather than passive theory.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = TRUST_ICONS[idx];
              return (
                <Reveal key={pillar.id} delay={idx * 0.08}>
                  <article className="group flex h-full flex-col justify-between border border-[#10243A]/12 bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:border-[#C5A46D]">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#10243A]/10 pb-5">
                        <span className="font-sans text-xs font-semibold tracking-widest text-[#C5A46D] tabular-nums">
                          {pillar.index}
                        </span>
                        <Icon
                          className="h-5 w-5 text-[#315B85] transition-colors duration-200 group-hover:text-[#10243A]"
                          strokeWidth={1.6}
                        />
                      </div>
                      <h3 className="mt-6 font-serif text-2xl font-medium text-[#10243A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#10243A]/75">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR COURSES SECTION */}
      <section
        id="courses"
        ref={coursesRef}
        className="border-b border-[#10243A]/10 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#10243A]/10 pb-8 md:flex-row md:items-end">
            <div>
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                  Proposed Course Offerings
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#10243A] sm:text-4xl lg:text-[2.75rem]">
                  English Courses Designed Around Your Goals
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#10243A] underline decoration-[#C5A46D] decoration-2 underline-offset-8 transition-colors hover:text-[#315B85]"
              >
                <span>Compare All Courses</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </Reveal>
          </div>

          <p className="mt-5 max-w-3xl text-sm text-[#10243A]/70">
            Service categories below are presented for enquiry and consultation. Schedules, tuition formats, and availability are confirmed directly upon enquiry.
          </p>

          {/* Balanced 5-Card Editorial Grid (2 large top + 3 bottom) */}
          <div className="mt-10 grid gap-8 lg:grid-cols-6">
            {COURSES.map((course, idx) => {
              const isTopRow = idx < 2;
              return (
                <Reveal
                  key={course.id}
                  delay={idx * 0.06}
                  className={isTopRow ? 'lg:col-span-3' : 'lg:col-span-2'}
                >
                  <article className="group flex h-full flex-col border border-[#10243A]/12 bg-[#F8F6F0] transition-all duration-200 hover:-translate-y-1 hover:border-[#10243A]/30 hover:shadow-md">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <EditorialImage
                        src={course.image}
                        alt={course.imageAlt}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#315B85]">
                          <span className="font-semibold tabular-nums">
                            {course.indexNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{course.categoryLabel}</span>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-medium text-[#10243A]">
                          {course.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[#10243A]/80">
                          {course.shortDescription}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-[#10243A]/10 pt-4">
                          {course.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#10243A]/75"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C5A46D]"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-[#10243A]/10 pt-5">
                        <button
                          type="button"
                          onClick={() => onNavigate('courses', course.id)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-sm font-semibold text-[#10243A] transition-colors group-hover:text-[#315B85]"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY LEARN WITH US? SPLIT LAYOUT */}
      <section className="border-b border-[#10243A]/10 bg-[#F8F6F0] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageReveal className="h-full">
                <EditorialImage
                  src={IMAGES.londonClassroom}
                  alt="Adult learners conversing around an oak seminar table inside a Central London classroom"
                  className="h-full min-h-[340px]"
                  imgClassName="lg:h-full object-cover"
                />
              </ImageReveal>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6 lg:pl-4">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                  Proposed Brand Messaging · Study Ethos
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#10243A] sm:text-4xl lg:text-[2.75rem]">
                  Learn English in an Environment That Inspires.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#10243A]/80">
                  Our intended approach brings together calm academic rigour and practical conversation so learners can progress steadily at their own pace.
                </p>
              </Reveal>

              <ul className="mt-8 divide-y divide-[#10243A]/12 border-t border-b border-[#10243A]/12">
                {WHY_LEARN_POINTS.map((point, index) => (
                  <Reveal key={point.title} delay={index * 0.05}>
                    <li className="py-4">
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold text-[#C5A46D] tabular-nums">
                          0{index + 1}
                        </span>
                        <div>
                          <h3 className="font-serif text-lg font-medium text-[#10243A]">
                            {point.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#10243A]/70">
                            {point.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ul>

              <Reveal delay={0.2}>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#10243A] px-6 py-3 text-sm font-semibold text-[#10243A] transition-colors hover:bg-[#10243A] hover:text-white"
                  >
                    <span>Explore Our Philosophy</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE LEARNING EXPERIENCE (3-STEP PROCESS) */}
      <section className="border-b border-[#10243A]/10 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                The Learning Experience
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#10243A] sm:text-4xl">
                A Clear Three-Step Path Forward
              </h2>
            </Reveal>
          </div>

          <div className="relative mt-14">
            {/* Desktop horizontal timeline rail */}
            <div
              aria-hidden="true"
              className="absolute top-6 right-0 left-0 hidden h-[1px] bg-[#10243A]/15 md:block"
            >
              <motion.div
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#C5A46D]"
              />
            </div>

            {/* Mobile vertical rail */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-5 w-[1px] bg-[#C5A46D]/60 md:hidden"
            />

            <div className="grid gap-10 md:grid-cols-3 md:gap-8">
              {LEARNING_EXPERIENCE_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.1}>
                  <div className="relative pl-14 md:pl-0">
                    <div className="absolute top-0 left-0 flex h-10 w-10 items-center justify-center border border-[#C5A46D] bg-white font-serif text-sm font-semibold text-[#10243A] tabular-nums md:relative md:mb-6 md:h-12 md:w-12">
                      {step.number}
                    </div>
                    <p className="text-xs font-semibold tracking-wider text-[#315B85] uppercase">
                      {step.number} — Step
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#10243A]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#10243A]">
                      {step.description}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#10243A]/75">
                      {step.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEARN ENGLISH IN LONDON */}
      <section className="border-b border-[#10243A]/10 bg-[#E9EDF1]/55 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                  London as a Learning Destination
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#10243A] sm:text-4xl lg:text-[2.75rem]">
                  Make London Your Classroom.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed text-[#10243A]/80">
                  Learning English in an international capital surrounds you with authentic dialogue—from theatre and galleries to business districts and neighbourhood markets.
                </p>
                <p className="mt-2 text-xs text-[#10243A]/60">
                  Landmarks below illustrate London’s cultural surroundings and do not represent institute teaching venues.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Lead editorial Westminster card */}
            <Reveal className="lg:col-span-7">
              <article className="flex h-full flex-col border border-[#10243A]/10 bg-white">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <EditorialImage
                    src={LONDON_PLACES[0].image}
                    alt={LONDON_PLACES[0].imageAlt}
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <p className="text-xs font-medium text-[#315B85]">
                      {LONDON_PLACES[0].caption}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#10243A]">
                      {LONDON_PLACES[0].title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#10243A]/75">
                      {LONDON_PLACES[0].description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Stacked Tower Bridge & Covent Garden/Bloomsbury cards */}
            <div className="flex flex-col gap-8 lg:col-span-5">
              {LONDON_PLACES.slice(1).map((place, idx) => (
                <Reveal key={place.id} delay={(idx + 1) * 0.08} className="flex-1">
                  <article className="grid h-full border border-[#10243A]/10 bg-white sm:grid-cols-5">
                    <div className="aspect-[4/3] overflow-hidden sm:col-span-2 sm:aspect-auto">
                      <EditorialImage
                        src={place.image}
                        alt={place.imageAlt}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-6 sm:col-span-3">
                      <p className="text-xs font-medium text-[#315B85]">
                        {place.district}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-medium text-[#10243A]">
                        {place.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#10243A]/75">
                        {place.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SLIDER (CLEAR PLACEHOLDER SLOTS) */}
      <section className="border-b border-[#10243A]/10 bg-[#F8F6F0] py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                  Learner Feedback Showcase
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#10243A] sm:text-4xl">
                  Student &amp; Client Perspectives
                </h2>
              </Reveal>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial placeholder"
                className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#10243A]/20 bg-white text-[#10243A] transition-colors hover:border-[#10243A] hover:bg-[#10243A] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial placeholder"
                className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#10243A]/20 bg-white text-[#10243A] transition-colors hover:border-[#10243A] hover:bg-[#10243A] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 border border-[#10243A]/12 bg-white p-8 sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs font-semibold tracking-wider text-[#315B85] uppercase">
                  {currentTestimonial.statusLabel}
                </p>
                <blockquote className="mt-5 font-serif text-2xl leading-relaxed italic text-[#10243A] sm:text-3xl">
                  &ldquo;{currentTestimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-8 border-t border-[#10243A]/10 pt-5">
                  <p className="text-sm font-semibold text-[#10243A]">
                    {currentTestimonial.attribution}
                  </p>
                  <p className="mt-1 text-xs text-[#10243A]/65">
                    {currentTestimonial.context}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between border-t border-[#10243A]/10 pt-5">
              <span className="text-xs text-[#10243A]/60">
                Verified reviews will replace these placeholders once approved for publication.
              </span>
              <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
                {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeTestimonial}
                    aria-label={`View testimonial placeholder ${idx + 1}`}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2 cursor-pointer transition-all duration-200 ${
                      idx === activeTestimonial
                        ? 'w-7 bg-[#10243A]'
                        : 'w-2 bg-[#10243A]/25 hover:bg-[#10243A]/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#10243A] sm:text-4xl">
              Clear Answers Before You Enquire
            </h2>
          </Reveal>

          <div className="mt-10 divide-y divide-[#10243A]/12 border-t border-b border-[#10243A]/12">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#315B85]"
                  >
                    <span className="font-serif text-lg font-medium text-[#10243A] sm:text-xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#315B85] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="pb-6"
                      >
                        <p className="max-w-3xl text-sm leading-relaxed text-[#10243A]/80 sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="bg-[#10243A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              Begin Your Conversation
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight font-medium text-white sm:text-4xl lg:text-5xl">
              Ready to Take Your English Further?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80">
              Tell us about your learning goals and discover the right way to move forward.
            </p>
            <div className="mt-9">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-3 bg-[#C5A46D] px-8 py-4 text-sm font-semibold text-[#10243A] transition-colors duration-200 hover:bg-[#d6b782]"
              >
                <span>Start Your Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COURSES } from '../data/siteData';
import { CourseCategory, PageRoute } from '../types/site';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal, StaggerLine } from '../components/MotionPrimitives';

interface CoursesPageProps {
  selectedCourseId?: string | null;
  onEnquireCourse: (courseTitle: string) => void;
  onNavigate: (page: PageRoute) => void;
}

const CATEGORY_FILTERS: { value: CourseCategory; label: string }[] = [
  { value: 'all', label: 'All Programmes' },
  { value: 'general-group', label: 'General & Group' },
  { value: 'individual', label: 'Private Tuition' },
  { value: 'business-corporate', label: 'Business & Corporate' },
];

export function CoursesPage({
  selectedCourseId,
  onEnquireCourse,
  onNavigate,
}: CoursesPageProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');

  useEffect(() => {
    if (selectedCourseId) {
      setActiveCategory('all');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`course-detail-${selectedCourseId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [selectedCourseId]);

  const filteredCourses =
    activeCategory === 'all'
      ? COURSES
      : COURSES.filter((course) => course.category === activeCategory);

  const jumpToCourse = (courseId: string) => {
    setActiveCategory('all');
    window.setTimeout(() => {
      const el = document.getElementById(`course-detail-${courseId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="border-b border-[#10243A]/10 bg-[#10243A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerLine delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              Course Exploration · Central London
            </p>
          </StaggerLine>
          <StaggerLine delay={0.12}>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight font-medium text-white sm:text-5xl">
              English Language Courses Tailored to Everyday &amp; Professional Life.
            </h1>
          </StaggerLine>
          <StaggerLine delay={0.2}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Explore our five core study categories below. Course schedules, tuition arrangements, and current availability are confirmed directly upon enquiry.
            </p>
          </StaggerLine>
        </div>
      </section>

      {/* Course Category Navigation & Quick Jump */}
      <section className="border-b border-[#10243A]/10 bg-[#F8F6F0] py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label="Filter courses by category"
            className="flex flex-wrap items-center gap-1.5 bg-[#E9EDF1] p-1.5"
          >
            {CATEGORY_FILTERS.map((tab) => {
              const isSelected = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveCategory(tab.value)}
                  className={`min-h-[40px] cursor-pointer px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#10243A] text-white'
                      : 'text-[#10243A]/75 hover:bg-white/60 hover:text-[#10243A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Direct Course Anchors */}
          <nav
            aria-label="Course quick navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#10243A]/75"
          >
            {COURSES.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => jumpToCourse(course.id)}
                className="cursor-pointer whitespace-nowrap underline decoration-[#C5A46D]/60 underline-offset-4 transition-colors hover:text-[#10243A] hover:decoration-[#C5A46D]"
              >
                {course.indexNumber}. {course.title}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Course Breakdown */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {filteredCourses.map((course) => {
            const isHighlighted = selectedCourseId === course.id;
            return (
              <Reveal key={course.id}>
                <article
                  id={`course-detail-${course.id}`}
                  className={`scroll-mt-28 border transition-colors ${
                    isHighlighted
                      ? 'border-[#C5A46D] bg-[#F8F6F0]'
                      : 'border-[#10243A]/12 bg-[#F8F6F0]/65'
                  }`}
                >
                  <div className="grid lg:grid-cols-12">
                    {/* Left Image & Quick Note */}
                    <div className="flex flex-col border-b border-[#10243A]/10 lg:col-span-5 lg:border-r lg:border-b-0">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <EditorialImage
                          src={course.image}
                          alt={course.imageAlt}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#315B85]">
                            <span className="font-semibold tabular-nums">
                              {course.indexNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{course.categoryLabel}</span>
                          </div>
                          <h2 className="mt-2 font-serif text-3xl font-medium text-[#10243A]">
                            {course.title}
                          </h2>
                          <p className="mt-4 text-sm leading-relaxed text-[#10243A]/80">
                            {course.fullDescription}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-[#10243A]/10 pt-5">
                          <p className="text-xs text-[#10243A]/65">
                            {course.formatNote}
                          </p>
                          <button
                            type="button"
                            onClick={() => onEnquireCourse(course.title)}
                            className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 bg-[#10243A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#315B85] sm:w-auto"
                          >
                            <span>Enquire About {course.title}</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Right Structured Details */}
                    <div className="grid divide-y divide-[#10243A]/10 bg-white lg:col-span-7">
                      <div className="p-6 sm:p-8">
                        <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#315B85] uppercase">
                          Course Objectives
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {course.objectives.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#10243A]/85"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-6 sm:p-8">
                        <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#315B85] uppercase">
                          Who This Course Is Suitable For
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {course.suitableFor.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#10243A]/85"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#315B85]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-6 sm:p-8">
                        <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#315B85] uppercase">
                          Skills Learners May Develop
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {course.skillsDeveloped.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#10243A]/85"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C5A46D]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Bottom Consultation CTA */}
      <section className="border-t border-[#10243A]/10 bg-[#10243A] py-16 text-white lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-medium text-white">
              Unsure Which English Course Fits Your Goals?
            </h2>
            <p className="mt-3 text-base text-white/80">
              Share your current level, background, and learning aims via our enquiry form and we can guide you toward the most suitable format.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 bg-[#C5A46D] px-7 py-3.5 text-sm font-semibold text-[#10243A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d6b782]"
          >
            <span>Request Guidance</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

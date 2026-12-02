import { CONTACT_PLACEHOLDERS, COURSES } from '../data/siteData';
import { PageRoute } from '../types/site';

interface FooterProps {
  onNavigate: (page: PageRoute, courseId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#10243A]/10 bg-[#10243A] text-[#F8F6F0]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-serif text-2xl font-semibold tracking-tight text-white"
            >
              Learn English in London
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              An independent English language education and training institute in Central London, focused on practical communication, personalised study paths, and real-world confidence.
            </p>
            <p className="mt-6 text-xs tracking-wide text-[#C5A46D]">
              Central London, United Kingdom · Independent Language Education
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-widest text-white/60 uppercase">
              Institute
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer text-white/80 transition-colors hover:text-[#C5A46D]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer text-white/80 transition-colors hover:text-[#C5A46D]"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="cursor-pointer text-white/80 transition-colors hover:text-[#C5A46D]"
                >
                  Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer text-white/80 transition-colors hover:text-[#C5A46D]"
                >
                  Contact &amp; Enquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Programmes */}
          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-widest text-white/60 uppercase">
              Programmes
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('courses', course.id)}
                    className="cursor-pointer text-left text-white/80 transition-colors hover:text-[#C5A46D]"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-widest text-white/60 uppercase">
              Enquiries
            </h2>
            <dl className="mt-4 space-y-3 text-sm text-white/80">
              <div>
                <dt className="text-xs text-white/50">Location</dt>
                <dd>{CONTACT_PLACEHOLDERS.address}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/50">Email (Editable Placeholder)</dt>
                <dd className="break-all">{CONTACT_PLACEHOLDERS.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/50">Telephone</dt>
                <dd>{CONTACT_PLACEHOLDERS.telephone}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>&copy; {year} Learn English in London. All rights reserved.</p>
          <p>
            Service offerings &amp; schedules subject to confirmation upon enquiry.
          </p>
        </div>
      </div>
    </footer>
  );
}

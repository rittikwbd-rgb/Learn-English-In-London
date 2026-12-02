import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { PageRoute } from '../types/site';
import { EditorialImage } from '../components/EditorialImage';
import { ImageReveal, Reveal, StaggerLine } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageRoute, courseId?: string) => void;
}

const AUDIENCE_GROUPS = [
  {
    index: '01',
    title: 'International Students Living in London',
    description:
      'Learners settling into daily life in the UK who wish to speak and listen with greater ease across neighbourhoods, universities, and social circles.',
  },
  {
    index: '02',
    title: 'Working Professionals',
    description:
      'Specialists, managers, and executives aiming to refine clarity, tone, and confidence in meetings, presentations, and workplace correspondence.',
  },
  {
    index: '03',
    title: 'Adult English Learners',
    description:
      'Adults learning English as a second language who value thoughtful structure, respectful pacing, and practical real-world dialogue.',
  },
  {
    index: '04',
    title: 'Private One-to-One Learners',
    description:
      'Individuals seeking focused tuition tailored around personal milestones, pronunciation work, or specific communication situations.',
  },
  {
    index: '05',
    title: 'Organisations & Employers',
    description:
      'Businesses in London looking to support international employees through tailored corporate English communication training.',
  },
];

const PHILOSOPHY_PRINCIPLES = [
  {
    title: 'Clarity Over Memorisation',
    description:
      'Language becomes memorable when it is spoken, questioned, and applied to authentic situations rather than left on a worksheet.',
  },
  {
    title: 'Respect for Every Learner’s Pace',
    description:
      'Every student arrives with distinct strengths and hesitations. Thoughtful listening and constructive feedback allow confidence to grow naturally.',
  },
  {
    title: 'Context Rooted in London Life',
    description:
      'Studying in Central London bridges classroom dialogue with everyday interactions in commerce, culture, and city life.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="border-b border-[#10243A]/10 bg-[#10243A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerLine delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              About Us · Central London
            </p>
          </StaggerLine>
          <StaggerLine delay={0.12}>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight font-medium text-white sm:text-5xl">
              Thoughtful English Education Built Around Real Communication.
            </h1>
          </StaggerLine>
          <StaggerLine delay={0.2}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Learn English in London is an independent English language education and training institute focused on helping adult learners, international residents, and professionals communicate naturally in everyday and workplace life.
            </p>
          </StaggerLine>
        </div>
      </section>

      {/* Introduction & Our Approach Split Layout */}
      <section className="border-b border-[#10243A]/10 bg-[#F8F6F0] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                  Our Approach to Language Learning
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#10243A] sm:text-4xl">
                  Structured Guidance Meets Everyday Fluency.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#10243A]/80">
                  We believe meaningful progress comes from combining structured linguistic foundations with regular, purposeful speaking practice. Rather than rushing through rigid textbook chapters, our proposed approach focuses on how English is genuinely heard, spoken, and written in London today.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#10243A]/80">
                  Whether through General English, one-to-one Private English Lessons, collaborative Group Classes, or Business English, learners are encouraged to articulate ideas clearly and build lasting self-assurance.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal className="h-full">
                <EditorialImage
                  src={IMAGES.londonClassroom}
                  alt="Small group English seminar inside a sunlit Central London room"
                  className="h-full min-h-[320px]"
                  imgClassName="lg:h-full object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy & Editorial Pull Quote */}
      <section className="border-b border-[#10243A]/10 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl border-y border-[#10243A]/15 py-10 text-center">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                Teaching Philosophy
              </p>
              <blockquote className="mt-4 font-serif text-2xl leading-relaxed italic text-[#10243A] sm:text-3xl">
                &ldquo;Confidence in another language grows when learners feel heard, supported, and challenged with practical, real-world dialogue.&rdquo;
              </blockquote>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="h-full border border-[#10243A]/12 bg-[#F8F6F0] p-8">
                  <span className="text-xs font-semibold text-[#C5A46D] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#10243A]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#10243A]/75">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Welcome */}
      <section className="border-b border-[#10243A]/10 bg-[#E9EDF1]/50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#315B85] uppercase">
                  Who We Welcome
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight font-medium text-[#10243A] sm:text-4xl">
                  An Inclusive Community for Adult &amp; Professional Learners.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#10243A]/80">
                  London draws people from every background and profession. Our proposed programmes are shaped to support learners at different stages of life and career.
                </p>
                <div className="mt-8">
                  <EditorialImage
                    src={IMAGES.privateTuition}
                    alt="One-to-one English tuition conversation in a serene London study room"
                    className="aspect-[4/3] w-full"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#10243A]/12 border-t border-b border-[#10243A]/12 bg-white px-6 sm:px-8">
                {AUDIENCE_GROUPS.map((group, idx) => (
                  <Reveal key={group.index} delay={idx * 0.05}>
                    <div className="py-6">
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs font-semibold text-[#C5A46D] tabular-nums">
                          {group.index}
                        </span>
                        <div>
                          <h3 className="font-serif text-xl font-medium text-[#10243A]">
                            {group.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#10243A]/75">
                            {group.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Opportunities & Contact CTA */}
      <section className="bg-[#10243A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              Learning Opportunities
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight font-medium text-white sm:text-4xl">
              Explore Study Options Tailored to Your Aims.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80">
              Speak with us to discuss your English goals, explore suitable formats, and learn about upcoming availability in Central London.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <span>Browse Our Courses</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 bg-[#C5A46D] px-7 py-3.5 text-sm font-semibold text-[#10243A] transition-colors hover:bg-[#d6b782]"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

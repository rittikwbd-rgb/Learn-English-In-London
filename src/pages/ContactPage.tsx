import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_PLACEHOLDERS, COURSES } from '../data/siteData';
import {
  EnquiryFormErrors,
  EnquiryFormValues,
  submitEnquiryPreview,
  validateEnquiryForm,
} from '../services/enquiryService';
import { EnquirySubmissionResult } from '../types/site';
import { Reveal, StaggerLine } from '../components/MotionPrimitives';

interface ContactPageProps {
  preselectedCourse?: string | null;
}

const FORMAT_OPTIONS = [
  'In-Person in Central London',
  'Online Live Tuition',
  'Hybrid / Flexible',
  'Undecided — Seeking Recommendation',
];

const COURSE_OPTIONS = [
  ...COURSES.map((c) => c.title),
  'General Enquiry / Unsure Yet',
];

export function ContactPage({ preselectedCourse }: ContactPageProps) {
  const [values, setValues] = useState<EnquiryFormValues>({
    fullName: '',
    email: '',
    contactNumber: '',
    countryOfResidence: '',
    courseOfInterest: preselectedCourse || 'General English',
    preferredFormat: 'In-Person in Central London',
    message: '',
  });

  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<EnquirySubmissionResult | null>(null);

  useEffect(() => {
    if (preselectedCourse) {
      setValues((prev) => ({
        ...prev,
        courseOfInterest: preselectedCourse,
      }));
    }
  }, [preselectedCourse]);

  const handleChange = (field: keyof EnquiryFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiryPreview(values);
      setSubmissionResult(result);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmissionResult(null);
    setErrors({});
    setValues({
      fullName: '',
      email: '',
      contactNumber: '',
      countryOfResidence: '',
      courseOfInterest: preselectedCourse || 'General English',
      preferredFormat: 'In-Person in Central London',
      message: '',
    });
  };

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="border-b border-[#10243A]/10 bg-[#10243A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerLine delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              Contact &amp; Enquiries
            </p>
          </StaggerLine>
          <StaggerLine delay={0.12}>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight font-medium text-white sm:text-5xl">
              Begin Your English Learning Enquiry.
            </h1>
          </StaggerLine>
          <StaggerLine delay={0.2}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Tell us about your current goals, preferred learning format, and course of interest. Our enquiry form validates your details cleanly and is structured for direct email, CRM, or database integration.
            </p>
          </StaggerLine>
        </div>
      </section>

      {/* Main Contact Form + Details Grid */}
      <section className="bg-[#F8F6F0] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Enquiry Form Column */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="border border-[#10243A]/12 bg-white p-6 sm:p-10">
                  {submissionResult ? (
                    <div role="status" aria-live="polite" className="space-y-6">
                      <div className="flex items-start gap-4 border-b border-[#10243A]/10 pb-6">
                        <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#315B85]" />
                        <div>
                          <p className="text-xs font-semibold tracking-widest text-[#315B85] uppercase">
                            Enquiry Recorded (Frontend Preview) · Ref{' '}
                            <span className="tabular-nums">
                              {submissionResult.referenceId}
                            </span>
                          </p>
                          <h2 className="mt-2 font-serif text-2xl font-medium text-[#10243A] sm:text-3xl">
                            Thank You, {submissionResult.payload.fullName}.
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-[#10243A]/80">
                            Your enquiry details have been validated and recorded in this preview session.
                          </p>
                        </div>
                      </div>

                      <div className="border border-[#C5A46D]/50 bg-[#F8F6F0] p-5 text-sm leading-relaxed text-[#10243A]">
                        <p className="font-semibold text-[#10243A]">
                          Integration Notice
                        </p>
                        <p className="mt-1 text-[#10243A]/80">
                          {submissionResult.integrationNote}
                        </p>
                      </div>

                      <dl className="grid gap-4 border-t border-[#10243A]/10 pt-5 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-[#10243A]/60">Email</dt>
                          <dd className="mt-0.5 font-medium text-[#10243A]">
                            {submissionResult.payload.email}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#10243A]/60">Contact Number</dt>
                          <dd className="mt-0.5 font-medium text-[#10243A]">
                            {submissionResult.payload.contactNumber}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#10243A]/60">Country of Residence</dt>
                          <dd className="mt-0.5 font-medium text-[#10243A]">
                            {submissionResult.payload.countryOfResidence}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#10243A]/60">Course &amp; Format</dt>
                          <dd className="mt-0.5 font-medium text-[#10243A]">
                            {submissionResult.payload.courseOfInterest} ·{' '}
                            {submissionResult.payload.preferredFormat}
                          </dd>
                        </div>
                      </dl>

                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={handleResetForm}
                          className="min-h-[44px] cursor-pointer border border-[#10243A] px-6 py-2.5 text-sm font-semibold text-[#10243A] transition-colors hover:bg-[#10243A] hover:text-white"
                        >
                          Submit Another Enquiry
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                      <div className="border-b border-[#10243A]/10 pb-5">
                        <h2 className="font-serif text-2xl font-medium text-[#10243A] sm:text-3xl">
                          Course &amp; Tuition Enquiry Form
                        </h2>
                        <p className="mt-2 text-sm text-[#10243A]/70">
                          All fields marked with * are required so we can understand your requirements accurately.
                        </p>
                      </div>

                      <div className="grid gap-6 sm:grid-cols-2">
                        {/* Full Name */}
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block text-xs font-semibold tracking-wider text-[#10243A] uppercase"
                          >
                            Full Name *
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            autoComplete="name"
                            value={values.fullName}
                            onChange={(e) => handleChange('fullName', e.target.value)}
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                            placeholder="Your full name"
                            className={`mt-2 w-full border px-4 py-3 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#315B85] focus:outline-none ${
                              errors.fullName ? 'border-red-700 bg-red-50/40' : 'border-[#10243A]/20 bg-white'
                            }`}
                          />
                          {errors.fullName ? (
                            <p
                              id="fullName-error"
                              className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.fullName}</span>
                            </p>
                          ) : null}
                        </div>

                        {/* Email Address */}
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-semibold tracking-wider text-[#10243A] uppercase"
                          >
                            Email Address *
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            placeholder="name@example.com"
                            className={`mt-2 w-full border px-4 py-3 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#315B85] focus:outline-none ${
                              errors.email ? 'border-red-700 bg-red-50/40' : 'border-[#10243A]/20 bg-white'
                            }`}
                          />
                          {errors.email ? (
                            <p
                              id="email-error"
                              className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.email}</span>
                            </p>
                          ) : null}
                        </div>

                        {/* Contact Number */}
                        <div>
                          <label
                            htmlFor="contactNumber"
                            className="block text-xs font-semibold tracking-wider text-[#10243A] uppercase"
                          >
                            Contact Number *
                          </label>
                          <input
                            id="contactNumber"
                            name="contactNumber"
                            type="tel"
                            autoComplete="tel"
                            value={values.contactNumber}
                            onChange={(e) =>
                              handleChange('contactNumber', e.target.value)
                            }
                            aria-invalid={Boolean(errors.contactNumber)}
                            aria-describedby={
                              errors.contactNumber ? 'contactNumber-error' : undefined
                            }
                            placeholder="+44 7700 900000"
                            className={`mt-2 w-full border px-4 py-3 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#315B85] focus:outline-none ${
                              errors.contactNumber
                                ? 'border-red-700 bg-red-50/40'
                                : 'border-[#10243A]/20 bg-white'
                            }`}
                          />
                          {errors.contactNumber ? (
                            <p
                              id="contactNumber-error"
                              className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.contactNumber}</span>
                            </p>
                          ) : null}
                        </div>

                        {/* Country of Residence */}
                        <div>
                          <label
                            htmlFor="countryOfResidence"
                            className="block text-xs font-semibold tracking-wider text-[#10243A] uppercase"
                          >
                            Country of Residence *
                          </label>
                          <input
                            id="countryOfResidence"
                            name="countryOfResidence"
                            type="text"
                            autoComplete="country-name"
                            value={values.countryOfResidence}
                            onChange={(e) =>
                              handleChange('countryOfResidence', e.target.value)
                            }
                            aria-invalid={Boolean(errors.countryOfResidence)}
                            aria-describedby={
                              errors.countryOfResidence
                                ? 'countryOfResidence-error'
                                : undefined
                            }
                            placeholder="e.g. United Kingdom, Japan, Brazil"
                            className={`mt-2 w-full border px-4 py-3 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#315B85] focus:outline-none ${
                              errors.countryOfResidence
                                ? 'border-red-700 bg-red-50/40'
                                : 'border-[#10243A]/20 bg-white'
                            }`}
                          />
                          {errors.countryOfResidence ? (
                            <p
                              id="countryOfResidence-error"
                              className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>{errors.countryOfResidence}</span>
                            </p>
                          ) : null}
                        </div>

                        {/* Course of Interest */}
                        <div>
                          <label
                            htmlFor="courseOfInterest"
                            className="block text-xs font-semibold tracking-wider text-[#10243A] uppercase"
                          >
                            Course of Interest *
                          </label>
                          <select
                            id="courseOfInterest"
                            name="courseOfInterest"
                            value={values.courseOfInterest}
                            onChange={(e) =>
                              handleChange('courseOfInterest', e.target.value)
                            }
                            aria-invalid={Boolean(errors.courseOfInterest)}
                            className="mt-2 w-full border border-[#10243A]/20 bg-white px-4 py-3 text-sm text-[#10243A] focus:border-[#315B85] focus:outline-none"
                          >
                            {COURSE_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Preferred Learning Format */}
                        <div>
                          <label
                            htmlFor="preferredFormat"
                            className="block text-xs font-semibold tracking-wider text-[#10243A] uppercase"
                          >
                            Preferred Learning Format *
                          </label>
                          <select
                            id="preferredFormat"
                            name="preferredFormat"
                            value={values.preferredFormat}
                            onChange={(e) =>
                              handleChange('preferredFormat', e.target.value)
                            }
                            aria-invalid={Boolean(errors.preferredFormat)}
                            className="mt-2 w-full border border-[#10243A]/20 bg-white px-4 py-3 text-sm text-[#10243A] focus:border-[#315B85] focus:outline-none"
                          >
                            {FORMAT_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold tracking-wider text-[#10243A] uppercase"
                        >
                          Message &amp; Learning Goals *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          value={values.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'message-error' : undefined}
                          placeholder="Share your English learning objectives, preferred timeframe, or questions for our team..."
                          className={`mt-2 w-full border px-4 py-3 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#315B85] focus:outline-none ${
                            errors.message
                              ? 'border-red-700 bg-red-50/40'
                              : 'border-[#10243A]/20 bg-white'
                          }`}
                        />
                        {errors.message ? (
                          <p
                            id="message-error"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.message}</span>
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-[#10243A]/60">
                          Preview form ready for Email, CRM, or Supabase backend wiring.
                        </p>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 bg-[#10243A] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#315B85] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <Send className="h-4 w-4" />
                          <span>{submitting ? 'Validating...' : 'Submit Enquiry'}</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

            {/* Right Contact Details & Map Placeholder Column */}
            <div className="space-y-8 lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="border border-[#10243A]/12 bg-white p-6 sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#315B85] uppercase">
                    Institute Contact Details
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-[#10243A]">
                    Verify Before Publishing
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#10243A]/70">
                    Replace the editable placeholders below with confirmed telephone, email, and street address details prior to going live.
                  </p>

                  <dl className="mt-7 space-y-5 border-t border-[#10243A]/10 pt-6">
                    <div className="flex items-start gap-3.5">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" />
                      <div>
                        <dt className="text-xs font-semibold tracking-wider text-[#10243A]/60 uppercase">
                          Business Telephone
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#10243A]">
                          {CONTACT_PLACEHOLDERS.telephone}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" />
                      <div>
                        <dt className="text-xs font-semibold tracking-wider text-[#10243A]/60 uppercase">
                          Email (Editable Placeholder)
                        </dt>
                        <dd className="mt-1 text-sm font-medium break-all text-[#10243A]">
                          {CONTACT_PLACEHOLDERS.email}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]" />
                      <div>
                        <dt className="text-xs font-semibold tracking-wider text-[#10243A]/60 uppercase">
                          Central London Address
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#10243A]">
                          {CONTACT_PLACEHOLDERS.address}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </Reveal>

              {/* Editable Google Maps Integration Placeholder */}
              <Reveal delay={0.18}>
                <div className="border border-[#10243A]/12 bg-white p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#315B85] uppercase">
                      Google Maps Integration
                    </p>
                    <span className="text-xs text-[#10243A]/55">
                      Editable Placeholder
                    </span>
                  </div>

                  {/* Stylized Central London architectural orientation grid */}
                  <div className="relative mt-4 overflow-hidden border border-[#10243A]/15 bg-[#E9EDF1] p-6">
                    <svg
                      viewBox="0 0 400 220"
                      className="h-44 w-full text-[#10243A]"
                      role="img"
                      aria-label="Central London Google Maps integration placeholder"
                    >
                      <rect width="400" height="220" fill="#E9EDF1" />
                      {/* Stylized Central London street grid & River Thames curve */}
                      <path
                        d="M0 175 Q 110 140, 210 158 T 400 135"
                        fill="none"
                        stroke="#315B85"
                        strokeOpacity="0.28"
                        strokeWidth="16"
                      />
                      <line x1="60" y1="0" x2="60" y2="220" stroke="#10243A" strokeOpacity="0.1" />
                      <line x1="140" y1="0" x2="140" y2="220" stroke="#10243A" strokeOpacity="0.1" />
                      <line x1="220" y1="0" x2="220" y2="220" stroke="#10243A" strokeOpacity="0.1" />
                      <line x1="310" y1="0" x2="310" y2="220" stroke="#10243A" strokeOpacity="0.1" />
                      <line x1="0" y1="55" x2="400" y2="55" stroke="#10243A" strokeOpacity="0.1" />
                      <line x1="0" y1="110" x2="400" y2="110" stroke="#10243A" strokeOpacity="0.1" />

                      {/* Central London pin marker */}
                      <circle cx="200" cy="92" r="22" fill="#C5A46D" fillOpacity="0.22" />
                      <circle cx="200" cy="92" r="7" fill="#10243A" />
                      <circle cx="200" cy="92" r="3" fill="#C5A46D" />

                      <text
                        x="200"
                        y="132"
                        textAnchor="middle"
                        className="fill-[#10243A] font-serif text-[12px] font-medium"
                      >
                        Central London Location
                      </text>
                      <text
                        x="200"
                        y="148"
                        textAnchor="middle"
                        className="fill-[#315B85] font-sans text-[9px]"
                      >
                        Connect verified Google Maps Place ID on launch
                      </text>
                    </svg>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#10243A]/65">
                    This map container is reserved for an interactive Google Maps embed once the verified Central London street address and Place ID are confirmed.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

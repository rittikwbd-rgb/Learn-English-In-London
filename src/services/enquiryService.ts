import { EnquiryPayload, EnquirySubmissionResult } from '../types/site';

export interface EnquiryFormValues {
  fullName: string;
  email: string;
  contactNumber: string;
  countryOfResidence: string;
  courseOfInterest: string;
  preferredFormat: string;
  message: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const cleanedPhone = values.contactNumber.replace(/[\s()-]/g, '');
  if (!cleanedPhone || !/^\+?[0-9]{7,15}$/.test(cleanedPhone)) {
    errors.contactNumber = 'Please enter a valid contact telephone number (including country code if international).';
  }

  if (!values.countryOfResidence.trim() || values.countryOfResidence.trim().length < 2) {
    errors.countryOfResidence = 'Please specify your country of residence.';
  }

  if (!values.courseOfInterest.trim()) {
    errors.courseOfInterest = 'Please select a course or area of interest.';
  }

  if (!values.preferredFormat.trim()) {
    errors.preferredFormat = 'Please select your preferred learning format.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief overview of your learning goals (at least 10 characters).';
  }

  return errors;
}

/**
 * Structured submission handler ready to connect to a backend API route (/api/enquiry),
 * email service, CRM webhook, or Supabase table without falsely claiming live delivery
 * while no backend endpoint is connected.
 */
export async function submitEnquiryPreview(values: EnquiryFormValues): Promise<EnquirySubmissionResult> {
  const payload: EnquiryPayload = {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    contactNumber: values.contactNumber.trim(),
    countryOfResidence: values.countryOfResidence.trim(),
    courseOfInterest: values.courseOfInterest,
    preferredFormat: values.preferredFormat,
    message: values.message.trim(),
    submittedAt: new Date().toISOString(),
  };

  // Simulated brief async settle for UI transition smoothness
  await new Promise((resolve) => setTimeout(resolve, 250));

  const referenceId = `ENQ-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return {
    status: 'preview_recorded',
    referenceId,
    payload,
    integrationNote:
      'Preview mode: No email or CRM backend is currently connected, so this enquiry has been validated and captured locally only. Wire submitEnquiryPreview() to your email service, CRM webhook, or Supabase endpoint prior to launch.',
  };
}

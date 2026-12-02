export type PageRoute = 'home' | 'about' | 'courses' | 'contact';

export type CourseCategory = 'all' | 'general-group' | 'individual' | 'business-corporate';

export interface CourseItem {
  id: string;
  slug: string;
  indexNumber: string;
  title: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  objectives: string[];
  suitableFor: string[];
  skillsDeveloped: string[];
  image: string;
  imageAlt: string;
  formatNote: string;
}

export interface TestimonialItem {
  id: string;
  statusLabel: string;
  quote: string;
  attribution: string;
  context: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LondonPlaceItem {
  id: string;
  title: string;
  district: string;
  caption: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface EnquiryPayload {
  fullName: string;
  email: string;
  contactNumber: string;
  countryOfResidence: string;
  courseOfInterest: string;
  preferredFormat: string;
  message: string;
  submittedAt: string;
}

export interface EnquirySubmissionResult {
  status: 'preview_recorded';
  referenceId: string;
  payload: EnquiryPayload;
  integrationNote: string;
}

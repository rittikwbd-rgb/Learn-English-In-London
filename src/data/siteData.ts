import { CourseItem, FaqItem, LondonPlaceItem, PageRoute, TestimonialItem } from '../types/site';

export const IMAGES = {
  heroLondonStreet: '/src/assets/images/hero_london_street_1796216024393.jpg',
  londonClassroom: '/src/assets/images/london_classroom_1796216024268.jpg',
  privateTuition: '/src/assets/images/private_english_tuition_1796216024579.jpg',
  businessEnglish: '/src/assets/images/business_english_london_1796216024843.jpg',
  westminsterBigBen: '/src/assets/images/london_westminster_bigben_1796216024703.jpg',
  towerBridge: '/src/assets/images/london_tower_bridge_1796216026241.jpg',
} as const;

export const PAGE_META: Record<PageRoute, { title: string; description: string; path: string }> = {
  home: {
    title: 'Learn English in London | English Language School & Tuition',
    description:
      'Explore General English, Private English Lessons, Group Classes, Business English, and Corporate Training in Central London.',
    path: '/',
  },
  about: {
    title: 'About Us | Learn English in London',
    description:
      'Discover our teaching philosophy, communication-focused approach, and who we welcome at Learn English in London.',
    path: '/#/about',
  },
  courses: {
    title: 'English Courses in London | Learn English in London',
    description:
      'Compare General English, Private English Lessons, Group English Classes, Business English, and Corporate English Training in London.',
    path: '/#/courses',
  },
  contact: {
    title: 'Contact & Enquire | Learn English in London',
    description:
      'Submit an enquiry regarding English lessons, private tuition, group classes, or corporate English training in Central London.',
    path: '/#/contact',
  },
};

export const TRUST_PILLARS = [
  {
    id: 'purpose',
    index: '01',
    title: 'Learn with Purpose.',
    description:
      'Every study path starts with clarity on why English matters to you—whether navigating daily life in London, preparing for academic dialogue, or advancing your career.',
  },
  {
    id: 'confidence',
    index: '02',
    title: 'Build Real-World Confidence.',
    description:
      'Move beyond passive textbook grammar through guided speaking, attentive listening, and structured feedback designed for genuine conversations.',
  },
  {
    id: 'everyday',
    index: '03',
    title: 'Make English Part of Your Everyday Life.',
    description:
      'Practise language you can immediately apply in neighbourhoods, workplaces, cafés, and cultural spaces across Central London.',
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'general-english',
    slug: 'general-english',
    indexNumber: '01',
    title: 'General English',
    category: 'general-group',
    categoryLabel: 'Core Language Programme',
    shortDescription:
      'Develop your speaking, listening, reading and writing skills through structured language learning.',
    fullDescription:
      'Our General English programme is structured to strengthen all four core language skills in balanced progression, helping learners build accuracy, natural fluency, and everyday confidence in London.',
    highlights: [
      'Balanced speaking, listening, reading, and writing practice',
      'Practical grammar and everyday vocabulary in context',
      'Guidance adapted to your current proficiency stage',
    ],
    objectives: [
      'Strengthen conversational clarity and listening comprehension in daily situations',
      'Expand active vocabulary and grammatical precision across spoken and written English',
      'Build lasting confidence when interacting socially and practically in the UK',
    ],
    suitableFor: [
      'International residents and visitors living in or relocating to London',
      'Adult learners seeking steady, structured improvement across all language skills',
      'Students preparing for further study or broader English-speaking environments',
    ],
    skillsDeveloped: [
      'Natural conversational fluency & pronunciation awareness',
      'Everyday listening comprehension across varied accents',
      'Clear written correspondence & reading fluency',
    ],
    image: IMAGES.heroLondonStreet,
    imageAlt: 'Historic Georgian street in Central London bathed in morning sunlight',
    formatNote: 'Enquire for current format options and intake availability',
  },
  {
    id: 'private-english-lessons',
    slug: 'private-english-lessons',
    indexNumber: '02',
    title: 'Private English Lessons',
    category: 'individual',
    categoryLabel: 'One-to-One Tuition',
    shortDescription:
      'A personalised learning experience focused on individual learning goals.',
    fullDescription:
      'Designed around a single learner, Private English Lessons allow every session to focus directly on your linguistic priorities, pace, pronunciation, and personal or professional objectives.',
    highlights: [
      'Curriculum tailored around your individual objectives',
      'Focused speaking time and detailed personal feedback',
      'Flexible pacing aligned with your availability',
    ],
    objectives: [
      'Address specific speaking, writing, or pronunciation areas without classroom distractions',
      'Progress at a pace suited to your personal schedule and learning style',
      'Prepare thoughtfully for interviews, presentations, or life transitions in London',
    ],
    suitableFor: [
      'Individuals seeking dedicated one-to-one attention and customised study plans',
      'Busy professionals whose schedules vary from week to week',
      'Learners targeting specific communication goals or specialist vocabulary',
    ],
    skillsDeveloped: [
      'Targeted fluency and personalised pronunciation refinement',
      'Self-correction strategies and nuanced expression',
      'Confidence in high-stakes one-to-one or formal speaking contexts',
    ],
    image: IMAGES.privateTuition,
    imageAlt: 'Tutor and adult learner in conversation during a private one-to-one English lesson in London',
    formatNote: 'Personalised learning arrangements discussed upon enquiry',
  },
  {
    id: 'group-english-classes',
    slug: 'group-english-classes',
    indexNumber: '03',
    title: 'Group English Classes',
    category: 'general-group',
    categoryLabel: 'Collaborative Seminar',
    shortDescription:
      'Develop communication skills through collaborative language learning.',
    fullDescription:
      'Group English Classes create an encouraging, interactive setting where learners practise real dialogue, share perspectives with international peers, and grow accustomed to varied conversational rhythms.',
    highlights: [
      'Interactive discussions and collaborative speaking tasks',
      'Exposure to diverse international voices and viewpoints',
      'Structured tutor guidance in a supportive peer setting',
    ],
    objectives: [
      'Practise active listening and responsive speaking in multi-speaker conversations',
      'Gain fluency through structured pair work, debates, and real-world scenarios',
      'Build social confidence alongside fellow learners in Central London',
    ],
    suitableFor: [
      'International students and adults who enjoy learning alongside peers',
      'Learners wishing to practise spontaneous discussion and group interaction',
      'Residents looking for consistent, motivating weekly language practice',
    ],
    skillsDeveloped: [
      'Turn-taking, active listening, and group discussion skills',
      'Spontaneous speaking fluency under natural social dynamics',
      'Everyday cultural idioms and collaborative communication',
    ],
    image: IMAGES.londonClassroom,
    imageAlt: 'Adult learners participating in an English seminar around an oak table in a sunlit London classroom',
    formatNote: 'Enquire regarding current group availability and level placement',
  },
  {
    id: 'business-english',
    slug: 'business-english',
    indexNumber: '04',
    title: 'Business English',
    category: 'business-corporate',
    categoryLabel: 'Executive & Career',
    shortDescription:
      'Improve professional communication, workplace vocabulary and business interactions.',
    fullDescription:
      'Business English focuses on the clarity, tone, and diplomatic precision expected in international workplaces—covering meetings, negotiations, formal writing, and executive dialogue.',
    highlights: [
      'Workplace vocabulary, register, and professional tone',
      'Meetings, presentations, and client communication practice',
      'Clear business correspondence and report structuring',
    ],
    objectives: [
      'Communicate ideas persuasively and concisely in meetings and client briefings',
      'Refine formal and semi-formal register across emails, proposals, and calls',
      'Navigate cross-cultural business conversations with composure',
    ],
    suitableFor: [
      'Professionals working in London or collaborating with UK-based teams',
      'Managers, consultants, and specialists advancing into leadership communication',
      'Career-focused learners strengthening workplace fluency and credibility',
    ],
    skillsDeveloped: [
      'Structured presentation delivery and Q&A handling',
      'Diplomatic phrasing for negotiations and stakeholder dialogue',
      'Executive email, briefing, and summary writing',
    ],
    image: IMAGES.businessEnglish,
    imageAlt: 'Professionals engaging in a Business English communication session in a Central London townhouse boardroom',
    formatNote: 'Available for individual enquiry or tailored professional tracks',
  },
  {
    id: 'corporate-english-training',
    slug: 'corporate-english-training',
    indexNumber: '05',
    title: 'Corporate English Training',
    category: 'business-corporate',
    categoryLabel: 'Organisational Programmes',
    shortDescription:
      'Language training solutions for organisations seeking to improve employee communication.',
    fullDescription:
      'Designed for London and international employers, Corporate English Training supports teams in developing clearer internal collaboration, client-facing confidence, and sector-relevant English fluency.',
    highlights: [
      'Training frameworks scoped to organisational priorities',
      'Support for teams, departments, or individual key staff',
      'Consultation-led planning around workplace communication needs',
    ],
    objectives: [
      'Elevate clarity and consistency across client-facing and cross-border teams',
      'Align language practice with authentic workplace documents and workflows',
      'Provide employees with supportive, practical professional development',
    ],
    suitableFor: [
      'Organisations based in London onboarding international talent',
      'HR and Learning & Development teams seeking tailored employee language support',
      'Corporate departments aiming to strengthen presentation and client fluency',
    ],
    skillsDeveloped: [
      'Cross-team collaboration and meeting leadership in English',
      'Client relationship communication and written accuracy',
      'Industry-specific terminology and confident professional expression',
    ],
    image: IMAGES.towerBridge,
    imageAlt: 'Tower Bridge and the City of London commercial skyline at afternoon light',
    formatNote: 'Scoped by consultation with your organisation',
  },
];

export const WHY_LEARN_POINTS = [
  {
    title: 'Practical communication-focused learning',
    detail: 'Proposed approach prioritising spoken clarity, listening comprehension, and real-world phrasing over rote memorisation.',
  },
  {
    title: 'Flexible learning approaches',
    detail: 'Designed to explore formats that fit around work, study, and daily commitments in London.',
  },
  {
    title: 'Personalised learning goals',
    detail: 'Every enquiry begins with understanding what you wish to achieve and where you feel most hesitation today.',
  },
  {
    title: 'Individual and group learning options',
    detail: 'Choose between focused one-to-one attention or collaborative seminar conversation with peers.',
  },
  {
    title: 'Professional development opportunities',
    detail: 'Dedicated pathways for workplace fluency, executive presence, and employer-sponsored team training.',
  },
];

export const LEARNING_EXPERIENCE_STEPS = [
  {
    number: '01',
    title: 'Discover Your Goals',
    description: 'Understand your English learning objectives.',
    detail:
      'Share your current experience, daily priorities, and areas where you want greater ease—from social conversation to executive meetings.',
  },
  {
    number: '02',
    title: 'Find Your Learning Path',
    description: 'Explore a learning format that suits your requirements.',
    detail:
      'Discuss whether General English, Private Tuition, Group Classes, or Business English best aligns with your aims and schedule.',
  },
  {
    number: '03',
    title: 'Grow Your Confidence',
    description: 'Develop your communication skills through consistent learning.',
    detail:
      'Put structured language skills into daily practice across your work, studies, and everyday interactions in London.',
  },
];

export const LONDON_PLACES: LondonPlaceItem[] = [
  {
    id: 'westminster-big-ben',
    title: 'Westminster & Big Ben',
    district: 'Historic Civic Heart',
    caption: 'Surroundings & Inspiration · Westminster',
    description:
      'Living and studying in London places you within reach of centuries of civic debate, journalism, and public discourse along the Thames.',
    image: IMAGES.westminsterBigBen,
    imageAlt: 'Westminster Palace and Big Ben Elizabeth Tower reflected in the River Thames at golden hour',
  },
  {
    id: 'tower-bridge',
    title: 'Tower Bridge & The City',
    district: 'Commerce & Heritage',
    caption: 'Surroundings & Inspiration · River Thames',
    description:
      'Where historic maritime landmarks meet one of the world’s primary centres of international trade, law, finance, and creative enterprise.',
    image: IMAGES.towerBridge,
    imageAlt: 'Tower Bridge spanning the River Thames with the City of London skyline in the background',
  },
  {
    id: 'covent-garden-streets',
    title: 'Covent Garden & Bloomsbury Streets',
    district: 'Culture, Theatre & Literary Quarter',
    caption: 'Surroundings & Inspiration · Central London',
    description:
      'Independent bookshops, theatre piazzas, galleries, and neighbourhood cafés offer countless natural moments to listen, read, and speak English each day.',
    image: IMAGES.heroLondonStreet,
    imageAlt: 'Central London Georgian streetscape near Bloomsbury and Covent Garden in soft morning light',
  },
];

export const TESTIMONIAL_PLACEHOLDERS: TestimonialItem[] = [
  {
    id: 'placeholder-1',
    statusLabel: 'Placeholder Slot 01 · Pending Verification',
    quote: 'Student testimonial awaiting approval.',
    attribution: 'Verified Student Name — To Be Confirmed',
    context: 'General English / Group Classes · Placeholder review awaiting learner consent prior to publication.',
  },
  {
    id: 'placeholder-2',
    statusLabel: 'Placeholder Slot 02 · Pending Verification',
    quote: 'Student testimonial awaiting approval.',
    attribution: 'Verified Private Tuition Learner — To Be Confirmed',
    context: 'Private English Lessons · Placeholder review reserved for approved feedback.',
  },
  {
    id: 'placeholder-3',
    statusLabel: 'Placeholder Slot 03 · Pending Verification',
    quote: 'Corporate client testimonial awaiting approval.',
    attribution: 'Organisation Representative — To Be Confirmed',
    context: 'Business & Corporate English Training · Placeholder slot awaiting formal sign-off.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-courses',
    question: 'What English courses are available?',
    answer:
      'We present five core areas of study—General English, Private English Lessons, Group English Classes, Business English, and Corporate English Training—each subject to consultation and current availability. Please get in touch via our enquiry form so we can share options suited to your goals.',
  },
  {
    id: 'faq-private',
    question: 'Can I take private English lessons?',
    answer:
      'Yes, Private English Lessons are designed for learners seeking a personalised one-to-one format tailored to individual objectives. Current tutor availability and scheduling options are confirmed directly upon enquiry.',
  },
  {
    id: 'faq-group',
    question: 'Are group classes available?',
    answer:
      'Group English Classes focus on collaborative speaking and everyday communication with peers. Because group availability depends on current intake and proficiency grouping, please contact us to ask about upcoming opportunities.',
  },
  {
    id: 'faq-business',
    question: 'Do you offer business English?',
    answer:
      'Yes. We offer both individual Business English programmes for working professionals and Corporate English Training tailored for organisations. Enquire with details of your industry or team requirements to discuss an appropriate structure.',
  },
  {
    id: 'faq-enquire',
    question: 'How can I enquire about course availability?',
    answer:
      'You can submit your learning goals, preferred format, and course of interest through our Contact & Enquiry page. We aim to respond with tailored information regarding current availability and recommended next steps.',
  },
  {
    id: 'faq-location',
    question: 'Where is the institute located?',
    answer:
      'Learn English in London is focused on Central London, United Kingdom. Exact venue and street address details are marked for verification prior to final publication and are confirmed directly during the enquiry process.',
  },
];

export const CONTACT_PLACEHOLDERS = {
  telephone: 'Verify before publishing (e.g. +44 (0)20 7946 0000)',
  email: 'enquiries@example-learnenglishinlondon.co.uk',
  address: 'Central London, United Kingdom — Street address to be verified before publishing',
  hours: 'Enquiry desk hours to be confirmed prior to launch',
};

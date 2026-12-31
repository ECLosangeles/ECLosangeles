/** Starting copy for new Studio pages and for the website before first publication. */
const libraryLabels = {
  openLabel: 'Open PDF',
  emptyMessage: 'Documents will be posted here soon.',
};

export const pageDefaults = {
  aboutPage: {
    eyebrow: 'About us',
    title: 'Eleven volunteers. One town hall. A community that needed a neighbor.',
    lead: "ECLA — the Ethiopian Community of Los Angeles — is a 501(c)(3) civic nonprofit at {street}. We're inclusive, nonpolitical, and nonreligious. We work across four program areas, run entirely by member volunteers, and we answer to the people we serve.",
    missionLabel: 'Mission statement',
    visionLabel: 'Vision',
    historyLabel: 'Our story',
    historyTitle: 'Built by neighbors, in a town hall.',
    readMoreLabel: 'Read the full history',
    readMoreHref: '/about',
    seoTitle: 'About us',
    seoDescription:
      'ECLA is a 501(c)(3) civic nonprofit founded in 2019 by an eleven-member volunteer board, serving Ethiopian families across Greater Los Angeles.',
  },
  annualReportsPage: {
    eyebrow: 'Annual reports',
    title: 'What we did, year by year.',
    ...libraryLabels,
    seoTitle: 'Annual reports',
    seoDescription: "ECLA's annual reports, year by year.",
  },
  bylawsPage: {
    eyebrow: 'Bylaws',
    title: 'How we govern ourselves.',
    ...libraryLabels,
    seoTitle: 'Bylaws',
    seoDescription: "ECLA's bylaws, in English and Amharic.",
  },
  financialsPage: {
    eyebrow: 'Financials',
    title: 'Our filings, open to read.',
    ...libraryLabels,
    seoTitle: 'Financials',
    seoDescription: "ECLA's Form 990-EZ filings.",
  },
  programsPage: {
    eyebrow: '',
    title: '',
    lead: '',
    cardLabel: '',
    backLabel: 'All programs',
    programLabel: 'Program',
    videosTitle: 'Watch',
    documentsTitle: 'Know Your Rights',
    documentsIntro:
      'These guides are published by the organizations credited below and are reproduced here unchanged. They are general information, not legal advice.',
    helpsTitle: 'What we help with',
    bringTitle: 'What to bring',
    clinicLabel: 'Walk-in clinic',
    bookingLabel: 'Book a slot',
    clinicNote: 'Or just walk in. No appointment needed.',
    seoTitle: 'Programs',
    seoDescription:
      'Four program areas serving Ethiopian families across Greater Los Angeles — immigration services, older adult services, mental health services, and workforce development.',
  },
  eventsPage: {
    eyebrow: '',
    title: '',
    lead: '',
    seoTitle: 'Events',
    seoDescription:
      'Coffee mornings, book signings, festivals, conferences, galas — community life happens in person.',
  },
  donatePage: {
    eyebrow: 'Support ECLA',
    title: 'Every dollar stays in the community.',
    lead: "ECLA is 100% volunteer-powered. Your gift pays for printing, translation, kids' snacks at events, and the rent on the room where we meet.",
    disclaimer: 'ECLA is a 501(c)(3) — your gift is tax-deductible. EIN 84-4910814.',
    fallbackLabel: "The donation form couldn't load.",
    seoTitle: 'Donate',
    seoDescription:
      "ECLA is 100% volunteer-powered. Your gift pays for printing, translation, kids' snacks at events, and the rent on the room where we meet. ECLA is a 501(c)(3) — your gift is tax-deductible.",
  },
  membershipPage: {
    eyebrow: 'Become a member',
    title: 'Join ECLA. Help shape what we do next.',
    lead: "Members vote on board elections, get a say in priorities, and help fund every program ECLA runs. Annual dues — and that's it.",
    fallbackLabel: "The membership form couldn't load.",
    seoTitle: 'Membership',
    seoDescription:
      'Members vote on board elections, get a say in priorities, and help fund every program ECLA runs.',
  },
  volunteerPage: {
    eyebrow: 'Become a volunteer',
    title: 'Every program we run is staffed by volunteers.',
    lead: 'Immigration clinics, older adult services, mental health outreach, workforce development — all of it is member volunteers giving their time.',
    note: "The volunteer sign-up form is being prepared. In the meantime, email {email} or call {phone} and we'll get you started.",
    actionLabel: '',
    actionHref: '',
    seoTitle: 'Become a volunteer',
    seoDescription: 'Volunteer with ECLA — every program we run is staffed by member volunteers.',
  },
  contactPage: {
    organization: 'Ethiopian Community Los Angeles',
    street: '8911 S Western Ave',
    cityStateZip: 'Los Angeles, CA 90047',
    phone: '(323) 508-9960',
    email: 'info@eclosangeles.org',
    eyebrow: 'Get in touch',
    title: 'Reach the people behind ECLA.',
    lead: 'Drop in during walk-in hours, send an email, or use the form below. Real-person replies go out within a couple of business days.',
    contactTitle: 'By phone & email',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    addressTitle: 'In person',
    hours: 'Walk-in immigration clinic: Tuesdays, 10 AM – 2 PM. Other programs by appointment.',
    topicLabel: "What's this about?",
    generalTopic: 'General question',
    programsTopic: 'Program services',
    volunteerTopic: 'Volunteering',
    pressTopic: 'Press / partnership',
    detailsLabel: 'Your details',
    nameLabel: 'Name',
    messageLabel: 'Message',
    namePlaceholder: 'Selam Bekele',
    emailPlaceholder: 'you@example.com',
    messagePlaceholder: "What's on your mind?",
    submitLabel: 'Send message',
    sendingLabel: 'Sending…',
    errorMessage: 'Something went wrong. Please try again.',
    seoTitle: 'Contact',
    seoDescription:
      'Get in touch with ECLA — by email, phone, or in person at {street}, Los Angeles.',
  },
  storiesPage: {
    eyebrow: 'Our stories',
    title: 'The community in its own words.',
    lead: "A small but growing collection of stories from ECLA members, volunteers, and the neighbors we serve. New stories are added as they're shared with us.",
    seoTitle: 'Our stories',
    seoDescription:
      'Stories from ECLA volunteers, members, and the community we serve. Names and details shared with consent.',
  },
};

export type PageId = keyof typeof pageDefaults;

export const initialHistory = {
  paragraphs: [
    'ECLA started in conversations between Ethiopian Angelenos who saw their neighbors falling through the cracks — language barriers at the DMV, parents unsure how to enroll a child, elders missing benefits they qualified for.',
    "On September 28, 2019, those conversations became a town hall. By the end of the meeting, eleven volunteers had been elected to a founding board. Six months later, the pandemic arrived — and ECLA's first major work became bilingual health panels for community members navigating COVID in their second language.",
  ],
  timeline: [
    {
      _type: 'milestone',
      _key: 'date-Sep-2019',
      date: 'Sep 2019',
      body: 'Town hall meeting brings the community together to discuss forming an organization.',
    },
    {
      _type: 'milestone',
      _key: 'date-Oct-2019',
      date: 'Oct 2019',
      body: 'Eleven-member founding board elected. ECLA officially begins.',
    },
    {
      _type: 'milestone',
      _key: 'date-2020',
      date: '2020',
      body: 'Operations shift virtual during COVID-19. Bilingual community health panels launch.',
    },
    {
      _type: 'milestone',
      _key: 'date-2021-2022',
      date: '2021–2022',
      body: 'Subcommittees form. Programs expand to immigration, mental health, and youth.',
    },
    {
      _type: 'milestone',
      _key: 'date-Today',
      date: 'Today',
      body: 'Four program areas serving Ethiopian families across Greater Los Angeles.',
    },
  ],
};

export const initialDocuments = {
  annualReportsPage: [
    {
      _type: 'documentLink',
      _key: 'annual-report-2025',
      title: 'Annual Report 2025',
      href: '/documents/annual-reports/annual-report-2025.pdf',
    },
    {
      _type: 'documentLink',
      _key: 'annual-report-2024',
      title: 'Annual Report 2024',
      href: '/documents/annual-reports/annual-report-2024.pdf',
    },
    {
      _type: 'documentLink',
      _key: 'annual-report-2023',
      title: 'Annual Report 2023',
      href: '/documents/annual-reports/annual-report-2023.pdf',
    },
  ],
  bylawsPage: [
    {
      _type: 'documentLink',
      _key: 'ecla-bylaws-english',
      title: 'ECLA Bylaws — English',
      href: '/documents/bylaws/ecla-bylaws-english.pdf',
    },
    {
      _type: 'documentLink',
      _key: 'ecla-bylaws-amharic',
      title: 'ECLA Bylaws — Amharic',
      href: '/documents/bylaws/ecla-bylaws-amharic.pdf',
    },
  ],
  financialsPage: [
    {
      _type: 'documentLink',
      _key: 'form-990ez-2025',
      title: 'Form 990-EZ — 2025',
      href: '/documents/financials/form-990ez-2025.pdf',
    },
    {
      _type: 'documentLink',
      _key: 'form-990ez-2024',
      title: 'Form 990-EZ — 2024',
      href: '/documents/financials/form-990ez-2024.pdf',
    },
    {
      _type: 'documentLink',
      _key: 'form-990ez-2023',
      title: 'Form 990-EZ — 2023',
      href: '/documents/financials/form-990ez-2023.pdf',
    },
    {
      _type: 'documentLink',
      _key: 'form-990ez-2022',
      title: 'Form 990-EZ — 2022',
      href: '/documents/financials/form-990ez-2022.pdf',
    },
  ],
};

export type LibraryId = keyof typeof initialDocuments;

export function initialPage(id: PageId) {
  return {
    ...pageDefaults[id],
    ...(id === 'aboutPage' ? initialHistory : {}),
    ...(id in initialDocuments ? { documents: initialDocuments[id as LibraryId] } : {}),
  };
}

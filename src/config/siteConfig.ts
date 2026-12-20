export const siteConfig = {
  conference: {
    fullName: "Omni Model United Nations Conference 2026",
    shortName: "OMNIMUNC'26",
    organiser: "Omni Diplomatic Forum",
    organiserShort: "ODF",
    slogan: "Diplomacy for All.",
    datesLabel: "26 — 27 — 28 December 2026",
    datesShort: "26–28 December 2026",
    openingDateISO: "2026-12-26T09:00:00+06:00",
    venue: "Uttara University",
    venueCountry: "Uttara University · Bangladesh",
    eligibility: "No specific eligibility restrictions.",
  },
  logos: {
    odf: "https://i.postimg.cc/T25L1PYj/odf-logo-removebg-preview.png",
    uttaraUniversity: "https://www.uttara.ac.bd/wp-content/uploads/2023/07/black-uu-logo.png",
  },
  contact: {
    emails: ["omnidiplomaticforum@gmail.com", "mail@odfbd.org"],
  },
  socials: {
    facebook: "https://facebook.com/OMNIDF",
    instagram: "https://instagram.com/odf.official_",
    linktree: "https://linktr.ee/odf.official",
  },
  maps: {
    directionsUrl: "https://maps.app.goo.gl/hnk2M6uvARhsG1p26",
    embedUrl: "https://maps.google.com/maps?q=Uttara%20University%20Bangladesh&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  paymentConfirmation: {
    heading: "Already Paid?",
    text: "Complete your payment confirmation using the official form.",
    cta: "CONFIRM YOUR PAYMENT",
    url: "https://forms.gle/5HDazDKswUx57W656",
  },
};

export type RegistrationStatus = "open" | "coming-soon" | "closed";

export interface RegistrationPathway {
  id: string;
  index: string;
  category: string;
  scriptWord: string;
  title: string;
  description: string;
  fee: string | null;
  originalFee?: string;
  feeNote?: string;
  status: RegistrationStatus;
  statusLabel: string;
  cta: string;
  url: string | null;
  audience: "delegate" | "ambassador" | "board";
  audienceLabel: string;
}

export const registrationPathways: RegistrationPathway[] = [
  {
    id: "regular-bird",
    index: "I",
    category: "Delegate Registration",
    scriptWord: "Regular",
    title: "Regular Bird",
    description: "The Regular Bird delegate registration window for OMNIMUNC'26 has closed. Thank you to everyone who registered.",
    fee: null,
    feeNote: "Regular Bird registration has closed.",
    status: "closed",
    statusLabel: "Registration Closed",
    cta: "REGISTRATION CLOSED",
    url: null,
    audience: "delegate",
    audienceLabel: "For Delegates",
  },
  {
    id: "late-bird",
    index: "II",
    category: "Delegate Registration",
    scriptWord: "Late",
    title: "Late Bird",
    description: "The Late Bird registration window for OMNIMUNC'26 will not be opening. All delegate registration has now closed.",
    fee: null,
    feeNote: "Late Bird registration will not open.",
    status: "closed",
    statusLabel: "Registration Closed",
    cta: "REGISTRATION CLOSED",
    url: null,
    audience: "delegate",
    audienceLabel: "For Delegates",
  },
  {
    id: "campus-ambassador",
    index: "III",
    category: "Ambassador Programme",
    scriptWord: "Campus",
    title: "Campus Ambassador",
    description: "The Campus Ambassador programme invited students to represent OMNIMUNC'26 within their institutions and bring their campuses to the diplomatic table.",
    fee: null,
    feeNote: "Applications for the Campus Ambassador programme have closed.",
    status: "closed",
    statusLabel: "Applications Closed",
    cta: "APPLICATIONS CLOSED",
    url: null,
    audience: "ambassador",
    audienceLabel: "For Ambassadors",
  },
  {
    id: "executive-board",
    index: "IV",
    category: "Board Application",
    scriptWord: "Executive",
    title: "Executive Board",
    description: "Applications to join the OMNIMUNC'26 Executive Board have closed. Thank you to everyone who applied.",
    fee: null,
    feeNote: "Executive Board applications have closed.",
    status: "closed",
    statusLabel: "Applications Closed",
    cta: "APPLICATIONS CLOSED",
    url: null,
    audience: "board",
    audienceLabel: "For Board Applicants",
  },
  {
    id: "secretariat-board",
    index: "V",
    category: "Board Application",
    scriptWord: "Secretariat",
    title: "Secretariat Board",
    description: "Applications to join the OMNIMUNC'26 Secretariat Board have closed. Thank you to everyone who applied.",
    fee: null,
    feeNote: "Secretariat Board applications have closed.",
    status: "closed",
    statusLabel: "Applications Closed",
    cta: "APPLICATIONS CLOSED",
    url: null,
    audience: "board",
    audienceLabel: "For Board Applicants",
  },
];

export const campusAmbassadorIncentives = [
  {
    title: "Registration Fee Refund",
    text: "A Campus Ambassador who successfully brings at least 10 paid delegates through their referral receives a refund of their registration fee.",
  },
  {
    title: "Top Ambassador Award",
    text: "The Campus Ambassador with the highest number of referred paid delegates receives BDT 7,000.",
  },
];

export const faqs = [
  {
    q: "What is OMNIMUNC'26?",
    a: "OMNIMUNC'26 is the Omni Model United Nations Conference 2026, organised by the Omni Diplomatic Forum (ODF) under the slogan “Diplomacy for All.” It is an opportunity to engage with global affairs, exchange perspectives, challenge ideas and experience the art of diplomacy.",
  },
  {
    q: "When will the conference take place?",
    a: "The conference takes place over three days — 26, 27 and 28 December 2026.",
  },
  {
    q: "Where will the conference take place?",
    a: "OMNIMUNC'26 will be hosted at Uttara University, Bangladesh. Use the Get Directions button in the Venue section to open the location in Google Maps.",
  },
  {
    q: "Who can register?",
    a: "OMNIMUNC'26 registration and all application windows have now closed. Thank you to everyone who registered or applied.",
  },
  {
    q: "How much does Regular Bird registration cost?",
    a: "Regular Bird registration for OMNIMUNC'26 has closed. Thank you to everyone who registered.",
  },
  {
    q: "How much does Campus Ambassador registration cost?",
    a: "Applications for the OMNIMUNC'26 Campus Ambassador programme have closed. Thank you to everyone who applied.",
  },
  {
    q: "What are the Campus Ambassador incentives?",
    a: "A Campus Ambassador who successfully brought at least 10 paid delegates through their referral was eligible for a refund of their registration fee. The Campus Ambassador with the highest number of referred paid delegates receives BDT 7,000 as the Top Ambassador Award.",
  },
  {
    q: "How do I confirm my payment?",
    a: "After paying, complete the official Payment Confirmation form linked on this portal under “Already Paid?” so the organisers can verify and confirm your registration.",
  },
  {
    q: "When will Late Bird registration open?",
    a: "The Late Bird registration window did not open. All OMNIMUNC'26 delegate registration has now closed.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Registration", href: "#registration" },
  { label: "Venue", href: "#venue" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

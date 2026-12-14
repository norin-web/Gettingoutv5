export const site = {
  brand: "Getting Out",
  tagline: "Letters, request timelines, and visit plans for iPhone.",
  email: "aino@virtanenapp.click",
  year: 2026,
  description:
    "Getting Out helps families stay organized while waiting for facility approval, with letters and postcards, dated request steps, facility details, and visit plans.",
} as const;

export const app = {
  id: "6846502640",
  url: "https://apps.apple.com/app/id6846502640",
  category: "Letters and Visit Planning for iPhone",
} as const;

export const nav = [
  { label: "Home", to: "/" },
  { label: "App", to: "/app" },
  { label: "About", to: "/about" },
  { label: "Support", to: "/support" },
  { label: "Contact", to: "/contact" },
] as const;

export const hero = {
  headline: "Stay close while you wait.",
  lead: "Write letters and postcards on your phone, keep a dated timeline of your connection request, and prepare for visiting day with a checklist.",
  ctaPrimary: "Download on the App Store",
  ctaSecondary: "Explore the App",
  screens: [
    { src: "/images/screen-contacts.webp", alt: "Contacts screen showing dated request timeline while waiting for approval" },
    { src: "/images/screen-letters.webp", alt: "Letters and postcards saved with illustrated postage stamps" },
    { src: "/images/screen-visit.webp", alt: "Upcoming visit details with checklist and day-before reminder" },
  ],
} as const;

export const bento = {
  heading: "Everything you need in one calm place.",
  lead: "Every tool in Getting Out follows the real steps families take from the first request to visiting day.",
  tall: {
    title: "Write before approval",
    body: "Draft letters or postcards right away. Clear notes remind you that drafts stay on your phone until approval and that facility staff read all mail.",
    src: "/images/screen-compose.webp",
    alt: "Letter composer showing Letter and Postcard switcher and local save notice",
  },
  sideTop: {
    title: "Dated request timeline",
    body: "Track each request from Sent to In review and Approved, with the date sent and typical review timeframes.",
    src: "/images/screen-timeline.webp",
    alt: "Dated request timeline with Sent date, In review, and Approved timeframes",
  },
  sideBottom: {
    title: "Illustrated stamps",
    body: "Choose from illustrated postage stamps for every letter or postcard you prepare.",
    src: "/images/screen-stamps.webp",
    alt: "Stamp picker sheet with illustrated postage stamps",
  },
  row: [
    {
      title: "Find a facility",
      body: "Search facilities across the United States and Mexico by name, city, or state.",
      src: "/images/screen-search.webp",
      alt: "Facility search screen for United States and Mexico",
    },
    {
      title: "Address and directions",
      body: "Copy the street address in one tap, view the map pin, and open directions before you travel.",
      src: "/images/screen-facility.webp",
      alt: "Facility details with street address, map pin, and directions",
    },
    {
      title: "Plan a visit",
      body: "Pick a contact, choose a day and time on the calendar, and note visitor details before you go.",
      src: "/images/screen-planner.webp",
      alt: "New visit planner with contact selector and calendar",
    },
  ],
} as const;

export const momentItems = [
  {
    id: "postcard",
    title: "Flip-over postcards",
    body: "Add a photo to the front of a postcard and tap to turn it over. Drafts stay saved on your phone until approval.",
    src: "/images/screen-postcard.webp",
    alt: "Postcard view with photo artwork and tap to turn over prompt",
  },
  {
    id: "share",
    title: "Share request updates",
    body: "Let family members know when you sent a request and the typical 3 to 10 day window, with a toggle to include or hide the ID number.",
    src: "/images/screen-share.webp",
    alt: "Share sheet showing request status summary and optional ID toggle",
  },
  {
    id: "language",
    title: "Choose your language",
    body: "Switch the app language during setup or anytime in Settings using searchable language selection.",
    src: "/images/screen-language.webp",
    alt: "Searchable language selection screen in Getting Out",
  },
] as const;

export const showcaseTabs = [
  {
    id: "contacts",
    label: "Contacts",
    title: "Every contact and request status",
    body: "See active requests at the top of Contacts with a day counter and timeline, plus clear indicators when a facility takes longer than usual.",
    src: "/images/screen-contacts.webp",
    alt: "Contacts tab showing active request progress and saved contacts",
  },
  {
    id: "letters",
    label: "Letters",
    title: "Letters and postcards by contact",
    body: "Keep letters and photo postcards grouped by loved one, each with an illustrated stamp and clear pending status.",
    src: "/images/screen-letters.webp",
    alt: "Letters list grouped by contact with illustrated stamps",
  },
  {
    id: "visits",
    label: "Visits",
    title: "Visit checklist and day-before reminder",
    body: "Track photo ID, confirmation calls, and dress code questions in one checklist, with an optional reminder the day before.",
    src: "/images/screen-visit.webp",
    alt: "Upcoming visit details with checklist and reminder toggle",
  },
  {
    id: "facilities",
    label: "Facilities",
    title: "Street addresses and map pins",
    body: "Look up facilities in the United States or Mexico, copy the street address, open directions, and see a note to call ahead for visiting hours.",
    src: "/images/screen-facility.webp",
    alt: "Facility street address, map pin, and visiting hours note",
  },
] as const;

export const deepSplits = [
  {
    title: "Keep family in the loop",
    body: "Share a plain summary of when your request was sent and the typical 3 to 10 day review window. Decide with one toggle whether to include the ID number.",
    src: "/images/screen-share.webp",
    alt: "Share request update sheet with optional ID number toggle",
    cta: "See all features",
    to: "/app",
  },
  {
    title: "Use it in your language",
    body: "Choose your preferred language during onboarding or switch later in Settings. You can also clear all locally saved data from Settings at any time.",
    src: "/images/screen-language.webp",
    alt: "Searchable language picker screen",
    cta: "Visit Support",
    to: "/support",
  },
] as const;

export const downloadBand = {
  heading: "Ready when you are.",
  body: "Download Getting Out for iPhone to start preparing letters, tracking your connection request, and organizing your next visit.",
  cta: "Download on the App Store",
  src: "/images/screen-postcard.webp",
  alt: "Getting Out app Postcard screen on iPhone",
} as const;

export type FaqItem = {
  id: string;
  topic: "Requests" | "Letters" | "Visits" | "Data";
  q: string;
  a: string;
};

export const faq: FaqItem[] = [
  {
    id: "write-before-approval",
    topic: "Letters",
    q: "Can I write letters before a connection request is approved?",
    a: "Yes. You can write letters and postcards right away. They stay saved on your phone with a pending badge until approval, and you can edit or delete them anytime.",
  },
  {
    id: "approval-timing",
    topic: "Requests",
    q: "How does the dated request timeline work?",
    a: "After you add a contact and log a request, Getting Out records the date sent and shows typical review timeframes (usually within 3 days for review and 3 to 10 days for approval). The app cannot receive a facility's answer directly yet, so check with the facility for updates.",
  },
  {
    id: "mail-review",
    topic: "Letters",
    q: "Who reviews mail sent to a facility?",
    a: "Facility staff read all mail. As reminded inside the letter editor, avoid including sensitive addresses, money, or plans to meet in your messages.",
  },
  {
    id: "facility-search",
    topic: "Requests",
    q: "Which countries are available in facility search?",
    a: "Facility search covers locations in the United States and Mexico. You can search by facility name, city, or state, then view the street address and open directions.",
  },
  {
    id: "visit-reminders",
    topic: "Visits",
    q: "How do visit reminders and checklists work?",
    a: "Each planned visit includes a checklist for items such as photo ID, calling ahead to confirm hours, and checking the dress code. You can toggle a reminder for the day before; notification permission is requested only when you turn on a visit reminder.",
  },
  {
    id: "delete-data",
    topic: "Data",
    q: "Can I delete my saved data from the app?",
    a: "Yes. You can remove individual drafts inside Letters or clear all locally saved information at once from Settings using Delete all data.",
  },
];

export const appPageSections = [
  {
    id: "contacts",
    label: "Contacts & Timeline",
    title: "Know where your request stands",
    summary:
      "Search facilities in the United States and Mexico, keep each loved one's contact card organized, and follow a dated timeline from the day your request is sent.",
    points: [
      "Date sent paired with typical review and approval timeframes",
      "Day counter showing how long a request has been pending",
      "Shareable status update with optional ID number toggle",
    ],
    screens: [
      { src: "/images/screen-contacts.webp", alt: "Contacts overview with request timeline" },
      { src: "/images/screen-timeline.webp", alt: "Detailed dated request timeline" },
    ],
  },
  {
    id: "letters",
    label: "Letters & Postcards",
    title: "Write today, keep everything ready",
    summary:
      "Prepare thoughtful letters and photo postcards even while waiting for approval. Personalize each note with illustrated stamps and flip postcards over to view both sides.",
    points: [
      "Switch cleanly between Letter and Postcard formats",
      "Illustrated postage stamp picker built into the composer",
      "Clear reminders that drafts remain on your phone until approval",
    ],
    screens: [
      { src: "/images/screen-letters.webp", alt: "Letters list with illustrated stamps" },
      { src: "/images/screen-compose.webp", alt: "Compose letter screen" },
    ],
  },
  {
    id: "visits",
    label: "Visits & Checklist",
    title: "Arrive prepared for visiting day",
    summary:
      "Plan upcoming visits on a calendar, keep visitor counts and facility details together, and work through a clear checklist before you leave.",
    points: [
      "Calendar date and time picker linked to your contacts",
      "Built-in preparation checklist for ID, confirmation call, and dress code",
      "Optional day-before visit reminder notification",
    ],
    screens: [
      { src: "/images/screen-planner.webp", alt: "New visit calendar planner" },
      { src: "/images/screen-visit.webp", alt: "Upcoming visit checklist and reminder" },
    ],
  },
  {
    id: "facilities",
    label: "Facilities & Languages",
    title: "Practical details in your language",
    summary:
      "Look up street addresses and map locations without hunting across multiple sites, and switch the interface language whenever you need.",
    points: [
      "Search United States and Mexico facilities by name, city, or state",
      "One-tap street address copy, map pin, and Get directions button",
      "Searchable language picker available from onboarding and Settings",
    ],
    screens: [
      { src: "/images/screen-facility.webp", alt: "Facility street address and map pin" },
      { src: "/images/screen-language.webp", alt: "Language picker screen" },
    ],
  },
] as const;

export const aboutContent = {
  heading: "Built for the quiet, practical parts of staying in touch.",
  lead: "Waiting on a facility approval, writing letters that matter, and getting ready for a visit involve dozens of small details. Getting Out gathers those steps into one calm iPhone app.",
  paragraphs: [
    "When someone you care about is in a correctional facility, staying connected often means juggling dates, addresses, mail rules, and visit preparation across scattered notes. Getting Out is designed to keep those essentials clear and easy to return to.",
    "You can start drafting letters and postcards immediately while your request is pending, keep a dated record of when you reached out, look up facility addresses across the United States and Mexico, and prepare for visits with a checklist and day-before reminder.",
    "For questions about the app, feedback, or support, write to us directly by email.",
  ],
} as const;

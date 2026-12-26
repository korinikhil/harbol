export const site = {
  name: "Harbor & Vale",
  title: "Harbor & Vale | Yacht and sailboat interior refits in Miami",
  description:
    "Harbor & Vale redesigns yacht and sailboat interiors in Miami. New layouts, joinery, upholstery and lighting, fitted to the hull you already own.",
  locality: "Miami",
  region: "FL",
  country: "US",
  areaServed: "South Florida",
  email: "hello@harborandvale.example",
  phone: { display: "(305) 555-0142", href: "tel:+13055550142" },
  fictionNotice: "Harbor & Vale is a fictional brand created for a sample build.",
  skipLinkLabel: "Skip to content",
} as const;

export const navigation = [
  { label: "Services", href: "/#services" },
  { label: "Before and after", href: "/#before-and-after" },
  { label: "Our story", href: "/#our-story" },
  { label: "Enquire", href: "/#enquire" },
] as const;

export const hero = {
  headline: "The boat you love, rebuilt from the inside.",
  supportingLine:
    "Harbor & Vale redesigns yacht and sailboat interiors in Miami. New layouts, joinery, upholstery and lighting, fitted to the hull you already own.",
  primaryAction: { label: "Plan a refit", href: "#enquire" },
  secondaryAction: { label: "See a before and after", href: "#before-and-after" },
} as const;

export const services = {
  heading: "What we do",
  items: [
    {
      name: "Interior redesign",
      description:
        "We measure the boat, redraw the layout and show you every surface in drawings before any work starts.",
    },
    {
      name: "Joinery and upholstery",
      description:
        "Cabinets, berths and seating built in our Miami workshop, in timber and fabrics chosen for salt, sun and damp.",
    },
    {
      name: "Lighting and electrical refit",
      description:
        "Warm, low-draw LED lighting and tidy switch panels, with a wiring record you can hand to your surveyor.",
    },
  ],
} as const;

export const beforeAfter = {
  heading: "Same hull. Different boat.",
  caption:
    "The same saloon before and after a refit. Both images are AI-generated to show the kind of change we make. They are not photographs of a real project.",
  beforeLabel: "Before",
  afterLabel: "After",
  sliderLabel: "Show more of the after photo",
} as const;

export const story = {
  heading: "A carpenter and a designer, one workshop",
  paragraphs: [
    "Harbor & Vale began in 2014 in a rented bay on the Miami River, when a boat carpenter and an interior designer kept being hired onto the same refits.",
    "Today a team of nine works from one workshop. The people who draw your interior are the people who build and fit it, and most boats are back on the water within a season.",
  ],
} as const;

export const enquiry = {
  heading: "Tell us about your boat",
  intro: "Four questions. We reply within two working days.",
  directContactHeading: "Or reach us directly",
  labels: {
    name: "Your name",
    email: "Email address",
    boatLength: "Boat length in feet",
    startMonth: "Preferred start month",
  },
  emptyMonthOption: "Choose a month",
  honeypotLabel: "Leave this field empty",
  submitLabel: "Send enquiry",
  pendingLabel: "Sending",
  errorPrefix: "Error:",
  errorSummaryHeading: "Please check these answers",
  confirmationHeading: "Enquiry sent",
  messages: {
    nameMissing: "Please enter your name.",
    nameLength: "Enter a name between 2 and 80 characters.",
    emailMissing: "Please enter your email address.",
    emailInvalid:
      "That email address doesn’t look right. Check for a missing @ or a typo.",
    boatLengthMissing: "Please enter your boat’s length in feet.",
    boatLengthInvalid: "Enter the length as a whole number between 15 and 200 feet.",
    startMonthMissing: "Please choose the month you would like work to start.",
    startMonthInvalid: "Choose one of the months in the list.",
    rejected: "We could not send that. Please wait a minute and try again.",
    serverFault:
      "Something went wrong on our side and your enquiry was not sent. Please try again in a few minutes.",
  },
  confirmation: (name: string, email: string) =>
    `Thank you, ${name}. We have your enquiry and will reply to ${email} within two working days.`,
} as const;

export const footer = {
  location: "Miami, Florida",
  creditsLink: { label: "Image credits", href: "/credits" },
  buildNoteLabel: "Build note",
} as const;

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: {
    shows: string;
    creator: string;
    source: string;
    licence: string;
  };
};

const aiImageCredit = {
  creator: "Optima Web Design",
  source: "AI-generated with Google Gemini",
  licence: "AI-generated. Not a photograph of a real boat or a real refit.",
} as const;

export const images = {
  hero: {
    src: "/images/hero-saloon.jpg",
    width: 2000,
    height: 1500,
    alt: "A yacht saloon with teak joinery, cream settees and navy cushions around a centre table, lit by daylight from the portlights.",
    credit: { shows: "A finished yacht saloon, used in the hero", ...aiImageCredit },
  },
  before: {
    src: "/images/refit-before.jpg",
    width: 2000,
    height: 1250,
    alt: "The saloon before the refit: cracked grey vinyl settees, stained overhead panels, loose wiring and a worn table.",
    credit: { shows: "A sailboat saloon before a refit", ...aiImageCredit },
  },
  after: {
    src: "/images/refit-after.jpg",
    width: 2000,
    height: 1250,
    alt: "The same saloon after the refit: cream upholstery with navy piping, teal cushions, restored teak and warm lighting under the lockers.",
    credit: { shows: "The same saloon after a refit", ...aiImageCredit },
  },
} as const satisfies Record<string, SiteImage>;

export const credits = {
  heading: "Image credits",
  intro:
    "Every image on this site is listed here with its creator, source and licence. The same table is in the build note.",
  columns: ["File", "What it shows", "Creator", "Source", "Licence"],
  backLink: "Back to the home page",
} as const;

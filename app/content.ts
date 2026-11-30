// Portfolio copy, projects, and the relationships behind them.
// Rule for project lines: say what the product is, not what I did on it.
// Results describe a specific milestone or workflow. Counts come from the catalog.
// No em dashes anywhere in copy.

export const CAL_URL = "https://cal.com/noahkim/15min";
const GITHUB_USER = "noahreeves-1";
const GITHUB_URL = `https://github.com/${GITHUB_USER}/`;
const LINKEDIN_URL = "https://www.linkedin.com/in/noahh-kim/";
const OSMOS_URL = "https://www.osmos.co/";
const DXCHART_URL = "https://dx-chart.com/";
const CRAWLER_APP_STORE = "https://apps.apple.com/us/app/crawler-nyc-happy-hour-finder/id6477375437";

// A run of inline copy; `href` turns the run into a link.
export interface TextPart {
  readonly text: string;
  readonly href?: string;
}

interface Link {
  readonly label: string;
  readonly href: string;
}

// ── SITE / HEADER ─────────────────────────────────────────────────────────────
export const SITE = {
  name: "Noah Kim",
  site: "noahk.im",
  nav: [
    { label: "GitHub", href: GITHUB_URL },
    { label: "LinkedIn", href: LINKEDIN_URL },
  ] as readonly Link[],
} as const;

// ── INTRO ─────────────────────────────────────────────────────────────────────
export const INTRO: {
  readonly headline: string;
  readonly title: readonly TextPart[];
  readonly bio: readonly string[];
  readonly cta: Link;
} = {
  headline: "Good with numbers. Better with people.",
  title: [
    { text: "Backend engineer at " },
    { text: "OSMOS", href: OSMOS_URL },
    { text: ". Co-founder of " },
    { text: "Dx-Chart", href: DXCHART_URL },
    { text: "." },
  ],
  bio: [
    "Hey, I'm Noah. I co-founded Dx-Chart and work with early-stage founders at OSMOS to turn their ideas into working products. My title is backend engineer, but I build web and mobile apps too.",
    "I studied marketing because I liked people and psychology, earned a master's in Business Analytics from SMU, and worked on data projects as a management consultant at Accenture. During the pandemic, before ChatGPT was around, I quit my job and taught myself to code.",
    "My analytics background still shapes how I build. I ask a lot of questions and usually start by figuring out what the data should look like. I've designed the database and built the backend for nearly every application I've worked on, including Crawler, an NYC happy-hour app that passed 10,000 monthly active users following its 2026 pivot.",
    "Relationships matter to me. Some of my closest friends go back to high school and college. Outside work, I run, try new recipes, read, and usually have a project of my own going. These days, I also have a small army of AI sidekicks helping me along the way.",
  ],
  cta: { label: "Book a 15-min call", href: CAL_URL },
};

// ── EXPERIENCE ────────────────────────────────────────────────────────────────
// `current` marks work I am doing right now: it gets the green dot and a bolder
// name. An entry with no `url` renders as plain text (not launched, or site gone).
export interface Entry {
  readonly name: string;
  readonly when: string;
  readonly desc: string;
  readonly stack?: readonly string[];
  readonly url?: string;
  readonly current?: boolean;
  readonly clients?: readonly { readonly name: string; readonly src: string }[];
}

// How `stack` is chosen. Every row answers "what is this built with?" the same
// way and in the same order: front end (React for web, Expo or Swift for mobile),
// back end, database, then at most two extras that set the project apart (a
// queue, search, the AI model when AI is the product). Next.js is listed only
// when it is also the back end. Left out: TypeScript, because it is in every
// project and the frameworks already imply it; tools that sit under another chip
// (ORMs, Vite, Tailwind); hosting; and services that do one job behind an API
// key (payments, sign-in, email).

interface ClientEntry extends Entry {
  readonly startMonth: string; // YYYY-MM, used for the client timeline.
}

// A place I work, with the client products I build there nested under it.
export interface Org {
  readonly name: string;
  readonly url: string;
  readonly when: string;
  readonly desc: string;
  readonly entries: readonly ClientEntry[];
}

export const CLIENT_WORK: {
  readonly title: string;
  readonly org: Org;
  readonly entries: readonly ClientEntry[];
} = {
  title: "Client work",
  org: {
    name: "OSMOS",
    url: OSMOS_URL,
    when: "Oct 2025 - now",
    desc: "Backend engineer on client products. I like my schemas tidy and my deploys boring.",
    entries: [
      {
        name: "Crawler",
        startMonth: "2025-10",
        when: "Oct 2025 - now",
        desc: "A happy hour finder for New York City, on iOS and Android.",
        stack: ["React", "Expo", "NestJS", "Postgres", "Redis", "BullMQ"],
        url: CRAWLER_APP_STORE,
        current: true,
      },
      {
        name: "HeyMe",
        startMonth: "2026-07",
        when: "Jul 2026 - now",
        desc: "A wellness app where you talk with an AI version of your future self.",
        stack: ["React", "Expo", "NestJS", "Postgres", "Claude"],
        current: true,
      },
      {
        name: "BumpSeat",
        startMonth: "2026-10",
        when: "Oct 2026 - now",
        desc: "An iOS app for buying a better seat at a discount once a live event has started.",
        stack: ["Swift", "NestJS", "Postgres"],
        current: true,
      },
      {
        name: "Conin",
        startMonth: "2025-11",
        when: "Nov 2025 - Jan 2026",
        desc: "A web platform that uses AI to analyze every residential property in New York City for investment opportunities.",
        stack: ["React", "NestJS", "Postgres", "BullMQ", "Claude"],
        url: "https://conin.io/",
      },
    ],
  },
  entries: [
    {
      name: "SpeedScribeAI",
      startMonth: "2025-09",
      when: "Sep - Dec 2025",
      desc: "AI speed-reading practice for the ACT.",
      stack: ["React", "Next.js", "Supabase", "OpenAI"],
      url: "https://www.speedscribeai.com/",
    },
    {
      name: "Knoxlabs",
      startMonth: "2025-05",
      when: "May - Nov 2025",
      desc: "A self-service B2B ordering portal for an XR hardware company.",
      stack: ["React", "NestJS", "Firebase"],
      url: "https://www.knoxlabs.com/",
    },
    {
      name: "Invenboost",
      startMonth: "2025-07",
      when: "Jul - Sep 2025",
      desc: "An AI voice agent that answers missed calls and books appointments.",
      stack: ["React", "Express", "Supabase", "Retell AI"],
    },
    {
      name: "ClearThinker",
      startMonth: "2025-06",
      when: "Jun - Jul 2025",
      desc: "A quiz game that teaches logical fallacies with fake tweets written from the day's headlines.",
      stack: ["React", "Next.js", "Redis", "Claude"],
      url: "https://clearthinkeracademy.com/",
    },
  ],
};

export const STARTUPS: { readonly title: string; readonly entries: readonly Entry[] } = {
  title: "Startups and personal projects",
  entries: [
    {
      name: "Dx-Chart",
      when: "Dec 2025 - now",
      desc: "Co-founder. HIPAA-ready AI charting for acupuncturists.",
      stack: ["React", "NestJS", "Postgres", "Gemini", "Claude"],
      url: DXCHART_URL,
      current: true,
    },
    {
      name: "BonusMaxx",
      when: "Independent product",
      desc: "A credit card planner that uses your cards, spending, and travel goals to suggest which card to open next and when.",
      stack: ["React", "Expo", "Convex", "Plaid", "Claude"],
      url: "https://bonusmaxx.app/",
    },
    {
      name: "Muffin",
      when: "May 2023 - Mar 2025",
      desc: "Co-founder. My first startup, an app for personalized food recommendations.",
      stack: ["React", "Expo", "NestJS", "Postgres", "Elasticsearch"],
      url: "https://muffinapp.io/",
    },
  ],
};

export const CONSULTING_LOGOS = [
  { name: "AT&T", src: "/att.webp" },
  { name: "Salesforce", src: "/salesforce-logo.png" },
  { name: "Ecolab", src: "/ecolab.webp" },
  { name: "Navy Federal Credit Union", src: "/navy-federal-credit-union.svg" },
  { name: "WaFd Bank", src: "/assets/logos/companies/wafd-bank.svg" },
  { name: "Red Hat", src: "/red-hat.webp" },
  { name: "Texas Workforce Commission", src: "/twc.webp" },
] as const;

// A job and school. Internships are stories, so they live in FLEXES instead.
export const BEFORE: { readonly title: string; readonly entries: readonly Entry[] } = {
  title: "Before engineering",
  entries: [
    {
      name: "Accenture",
      when: "Nov 2016 - Sep 2021",
      desc: "As a Digital Strategy Consultant, I worked on 10 projects across seven clients, covering data strategy, analytics, and implementation.",
      stack: ["SQL", "Tableau", "MDM", "RPA", "Salesforce"],
      clients: CONSULTING_LOGOS,
      url: "https://www.accenture.com/",
    },
    {
      name: "Southern Methodist University",
      when: "2011 - 2016",
      desc: "Bachelor's in marketing, then an MS in Business Analytics in the second cohort of a brand-new program.",
      url: "https://www.smu.edu/",
    },
  ],
};

// ── FLEXES ────────────────────────────────────────────────────────────────────
// One bold claim, then the dry follow-up.
export interface Flex {
  readonly claim: string;
  readonly detail: string;
}

export const FLEXES: { readonly title: string; readonly items: readonly Flex[] } = {
  title: "Things I'll bring up if you let me",
  items: [
    {
      claim: "Started as an unpaid intern.",
      detail: "Two weeks in, I handed the CEO a three-page marketing plan, and I ended the summer leading more than ten interns.",
    },
    {
      claim: "Won Franchisee of the Year out of 275+ locations.",
      detail: "That was a glass repair franchise, and I was the intern running their entire marketing (sales up 15%, ad spend down 13%).",
    },
    {
      claim: "Learned to code in Southeast Asia.",
      detail: "I quit consulting in 2021 and moved there for over a year to teach myself.",
    },
    {
      claim: "Led the backend on nearly every product I’ve worked on.",
      detail: "The one exception got 100K plays in its first month.",
    },
  ],
};

// ── GITHUB ────────────────────────────────────────────────────────────────────
// The numbers and the heatmap are read from the public profile once a day
// (app/components/lib/githubContributions.ts). If that read fails, the section hides.
export const GITHUB = {
  title: "On GitHub",
  user: GITHUB_USER,
  url: GITHUB_URL,
} as const;

// ── TRAVEL ────────────────────────────────────────────────────────────────────
// Countries I have visited, keyed by ISO 3166-1 numeric code (what the globe's
// map data uses). Add a country here and both the globe and the count update.
// The map is low-resolution, so a very small country (Singapore, Hong Kong,
// Monaco) raises the count but has no shape to fill in.
export interface Country {
  readonly name: string;
  readonly iso: string;
}

export const TRAVEL: { readonly title: string; readonly visited: readonly Country[] } = {
  title: "Travel",
  visited: [
    { name: "South Korea", iso: "410" },
    { name: "Japan", iso: "392" },
    { name: "China", iso: "156" },
    { name: "United States", iso: "840" },
    { name: "Canada", iso: "124" },
    { name: "Mexico", iso: "484" },
    { name: "United Kingdom", iso: "826" },
    { name: "France", iso: "250" },
    { name: "Italy", iso: "380" },
    { name: "Netherlands", iso: "528" },
    { name: "Poland", iso: "616" },
    { name: "Czechia", iso: "203" },
    { name: "Cambodia", iso: "116" },
    { name: "Thailand", iso: "764" },
    { name: "Laos", iso: "418" },
    { name: "Malaysia", iso: "458" },
    { name: "Vietnam", iso: "704" },
    { name: "Philippines", iso: "608" },
    { name: "Brazil", iso: "076" },
    { name: "Argentina", iso: "032" },
  ],
};

// ── FOOTER ────────────────────────────────────────────────────────────────────
export const FOOTER = {
  lead: "Hiring?",
  cta: { label: "Let's talk.", href: CAL_URL },
  socials: [
    { label: "LinkedIn", href: LINKEDIN_URL },
    { label: "GitHub", href: GITHUB_URL },
  ] as readonly Link[],
  quote: {
    text: "Don't pray for an easy life. Pray for the strength to endure a difficult one.",
    by: "Bruce Lee",
  },
} as const;

export const SOCIAL_IMAGE = {
  url: "/preview-image.webp",
  width: 1200,
  height: 630,
  alt: "Noah Kim’s portfolio, with his portrait and oversized silver and white lettering",
};

export const HERO = {
  since: "Building since 2021",
  role: "Product engineer",
  byline: "Co-founder of Dx-Chart",
  statement: "Accenture management consultant turned founder. I build AI-native tools for clinics and real estate investors. I lead the backend for Crawler, an NYC happy-hour app with 10,000+ monthly users.",
};

export const STUDIO_TIME = { location: "Los Angeles (CA)", timeZone: "America/Los_Angeles" };

export const APPROACH = {
  lead: "Show me the workaround.",
  detail: "The chart a clinician finishes after hours. The order buried in an email thread. That’s where I start building.",
  quote: "At Accenture I learned to ask who makes the decision and what they need to know. Building my own companies added a third question. What can we put in their hands this week?",
  paragraphs: [
    "At Dx-Chart, that meant following one acupuncture visit all the way into the signed note. The clinical details belong in the chart first. AI can draft from them, and the practitioner gets the final say.",
    "At Knoxlabs, the starting point was an inbox handling $600K in orders a year. A buyer needed to place an order and see what happened next. That became the first job of the portal.",
  ],
  caption: "Muffin at LA Tech Week",
  location: "Santa Monica, 2024",
};

export const WHY_INTRO = {
  opening: "I design the data model.",
  closing: "I stay for the launch.",
  text: "A founder can call me about a confusing screen or a slow query. I work on both sides of that conversation. Five years in data consulting and three products of my own shaped how I do it.",
};

export const WHY_ME = [
  { title: "Built around the decision", text: "I spent five years in data consulting at Accenture. Before I design a system, I want to know who relies on its output and what they’ll do with it. That answer shapes the data model." },
  { title: "One engineer from brief to release", text: "You work with me on scope, then try the software I build. When a screen feels wrong, we can follow it all the way back to the query together." },
];

export const SPECIALTIES = [
  { id: "backend", name: "Backend & data architecture", summary: "A dependable answer from a messy dataset.", image: "contour-atlas", text: "Conin screens New York City residential property data across 12 million rows, each with 1,200 columns. I standardized the source files and applied 37 screening rules before sending qualifying properties to the model.", categories: ["Data modeling", "APIs & services", "Background jobs", "Data pipelines"], project: "Conin", href: "/work/conin" },
  { id: "ai", name: "AI-native workflows", summary: "A model with a defined job and someone who can check its work.", image: "optical-path", text: "At Dx-Chart, a visit starts with structured clinical findings. The model drafts a note from those findings, and the practitioner can check the draft against the chart before signing.", categories: ["Structured inputs", "Model orchestration", "Draft generation", "Human review"], project: "Dx-Chart", href: "/work/dx-chart" },
  { id: "web-mobile", name: "Web & mobile products", summary: "The screen someone reaches for when it’s time to act.", image: "display-assembly", text: "On Crawler, someone standing on a New York street can open a map, find a nearby happy hour, and see the specials. I build the services behind those screens, including the jobs that deliver notifications.", categories: ["React & Expo", "Web applications", "Discovery & search", "Mobile services"], project: "Crawler", href: "/work/crawler" },
  { id: "integrations", name: "Platform integrations", summary: "One order, wherever the buyer starts.", image: "precision-connector", text: "Knoxlabs buyers can start an order on a partner’s site. I made the ordering module embeddable and connected it to HubSpot so the team could follow that order through the same workflow.", categories: ["Partner embeds", "CRM integration", "Order management"], project: "Knoxlabs", href: "/work/knoxlabs" },
  { id: "product-design", name: "Product strategy & prototyping", summary: "Find the one decision a first release needs to get right.", image: "prototype-study", text: "At Muffin, we wanted to know what happens when people choose a dish before they choose a restaurant. We put the food front and center in a working mobile feed and let people try it at LA Tech Week.", categories: ["Product discovery", "Interaction design", "Prototypes", "Live demos"], project: "Muffin", href: "/work/muffin" },
] as const;

export const PROCESS = [
  { title: "Understand", question: "Who is this for?", text: "Walk me through the job someone is trying to do today. If you already have a product, we’ll open it together and follow one real workflow.", output: "A shared problem to solve" },
  { title: "Scope", question: "What’s worth building first?", text: "We’ll pick the smallest release that can answer the important question. I’ll map the data, flag the unknowns, and agree on what you should see at the end.", output: "A first release we can describe" },
  { title: "Design", question: "How should it work in someone’s hands?", text: "I sketch the screens and connect them into a prototype. We’ll walk through the main task together, including what happens when data is missing or someone needs to undo a step.", output: "A prototype we can walk through" },
  { title: "Build", question: "Can you try it yourself?", text: "I build in working slices, from the database up to the screen. You can use each one and tell me where it misses before we build on top of it.", output: "Working software to try" },
  { title: "Ship & learn", question: "What happens in the real world?", text: "We’ll put it in people’s hands, watch how they use it, and fix the rough edges. That first feedback helps decide where to spend the next week.", output: "A live product and a next step" },
];

export const PROCESS_NOTES = [
  { title: "A working session", text: "Bring the spreadsheet, the sketch, or the screen that slows you down. We’ll walk through it together and pick the first thing worth changing." },
  { title: "A demo you can use", text: "You get a working version as each piece comes together. Try it with your team while there’s still time to change the design." },
];

export const PHILOSOPHY = "When I’m building one of my own products, I have to decide what’s worth spending the next two weeks on. I bring that same question to client work.";
export const PHILOSOPHY_QUESTION = "Whose day gets better when this ships?";

export const FAQ = [
  { q: "Can we work together if I only have an idea?", a: "Yes. Tell me who you’re building for and how they solve the problem today. We can use that to sketch the first workflow and decide what’s worth testing." },
  { q: "Can you join a product that’s already live?", a: "Yes. I’ve joined existing teams to untangle data pipelines, take over a backend, and help ship a new direction. We can start with the part of the product that’s slowing you down." },
  { q: "Which parts of the build do you own?", a: "My strongest area is the database and backend. I also build web and mobile interfaces. We’ll agree on what I own and how I’ll work with the rest of your team before development starts." },
  { q: "What should I bring to the first call?", a: "A description of the problem is enough. If you have a demo, a spreadsheet, or a sketch, bring it along. In 15 minutes we can usually tell whether it makes sense to keep talking." },
];

export const RESULTS = [
  { name: "Conin", value: "24 hours", label: "Runtime for an NYC property analysis", text: "The source files held 12 million rows with 1,200 columns each. Screening the data first brought an estimated 31-day run down to about a day.", href: "/work/conin" },
  { name: "Knoxlabs", value: "$100K+", label: "Sales through the portal in month one", text: "The self-service portal replaced an email workflow handling $600K in annual orders. In its first month, partners placed more than $100,000 in orders through it.", href: "/work/knoxlabs" },
  { name: "Crawler", value: "10,000+", label: "Monthly active users after relaunch", text: "Crawler averaged 300 to 500 monthly active users before the rebuild. About ten months after its January 2026 relaunch, it had more than 10,000.", href: "/work/crawler" },
];

export interface ClientPerspective {
  project: string;
  person: string;
  photo: string;
  headline: string;
  story: string;
}

export const CLIENT_STORIES: readonly ClientPerspective[] = [
  {
    project: "Conin", person: "Aaron Aryeh", photo: "/assets/images/clients/aaron-aryeh.webp",
    headline: "A property shortlist Aaron could check himself.",
    story: "Aaron described Conin’s property search as a black box. A run would stall, and his team couldn’t see why. I rebuilt the screening pipeline and aligned the property codes. When Aaron walked me through the new results, he could check each match himself. He told me most of the false positives were gone and he was finding properties worth a closer look.",
  },
  {
    project: "Knoxlabs", person: "Taron Khachatryan", photo: "/assets/images/clients/taron-khachatryan.webp",
    headline: "Two weeks from the first call to a working prototype.",
    story: "Taron spent half an hour showing me why a single hardware order could take his team 20 to 30 messages. He liked how quickly he could try the ordering flow himself. My development partner and I refined it with his solutions engineer and launched in three months. Partners now place their own orders, and Taron’s team can get on with shipping them.",
  },
  {
    project: "Crawler", person: "Caroline Sebastian", photo: "/assets/images/clients/caroline-sebastian.webp",
    headline: "Six weeks to relaunch Crawler.",
    story: "Caroline valued having someone on the team who would flag a risk and see the fix through. I took on Crawler’s backend and worked alongside a mobile engineer on the rebuild. We gave the team a place to test fixes before they reached users. About ten months after we relaunched, Crawler had grown from a few hundred monthly users to more than 10,000.",
  },
];
export const WRITING: readonly { title: string; href: string; date: string }[] = [];

export const CLIENT_LOGOS: Record<string, string> = {
  "HeyMe": "/assets/logos/companies/heyme.webp",
  "BumpSeat": "/assets/logos/companies/bumpseat.svg",
  "Knoxlabs": "/knoxlabs-logo.svg",
  "Crawler": "/crawler-logo.svg",
  "Conin": "/conin-logo.svg",
  "ClearThinker": "/clear-thinker-logo.png",
  "Invenboost": "/invenboost-logo.png",
};

// Add a photo to a credit to display it in place of the product mark.
export const HERO_CLIENTS: readonly { name: string; photo?: string }[] = [
  ...CLIENT_STORIES.map(({ project, photo }) => ({ name: project, photo })),
  { name: "Invenboost" },
];

export const ALL_CLIENTS = [...CLIENT_WORK.org.entries, ...CLIENT_WORK.entries];
export const WORK_COUNT = ALL_CLIENTS.length + STARTUPS.entries.length;
export const projectSlug = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export const MENU = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Specialties", href: "/#specialties" },
  { label: "Process", href: "/#process" },
  { label: "Philosophy", href: "/#philosophy" },
  ...(WRITING.length ? [{ label: "Writing", href: "/#writing" }] : []),
  { label: "Contact", href: "#contact" },
];

export interface CaseStudy {
  imageSize: readonly [width: number, height: number];
  cover?: { src: string; width: number; height: number; alt: string };
  slug: string;
  name: string;
  category: string;
  role: string;
  lead: string;
  brief: string;
  decisions: { title: string; text: string }[];
  outcome: string;
  outcomeLink?: Link;
  caption: string;
}

export const CASES: readonly CaseStudy[] = [
  {
    imageSize: [1720, 1063],
    slug: "dx-chart", name: "Dx-Chart", category: "Healthcare / Clinical software", role: "Co-founder & product engineer",
    lead: "AI-assisted charting for acupuncturists, now in use at 5+ clinics.",
    brief: "An acupuncturist might record pulse quality, tongue appearance, and the points used during a single visit. We built Dx-Chart so those findings could carry through to the clinical note and the report an insurer needs.",
    decisions: [
      { title: "Model the visit in 160+ structured fields.", text: "I built the chart around what an acupuncturist actually records. A finding entered during the exam can appear in the visit note and support a later medical necessity report without the practitioner typing it twice." },
      { title: "Keep patient identity out of AI requests.", text: "The model receives clinical findings for the draft. The request schema excludes patient identity fields, including name, date of birth, address, phone number, and email. Any free-text notes are sent as the practitioner entered them." },
      { title: "Give the practitioner the final word.", text: "AI drafts the history of present illness and medical necessity reports for the acupuncturist to review. A separate template builds the SOAP note from the chart." },
      { title: "Support the language of the practice.", text: "Korean and Chinese field translations let practitioners work with familiar terminology alongside the English chart." },
    ],
    outcome: "When an insurer asks why treatment should continue, the acupuncturist can select the relevant visits, generate a draft report, and check it against the original findings.",
    caption: "The Dx-Chart charting workspace",
  },
  {
    imageSize: [1600, 900],
    slug: "conin", name: "Conin", category: "Real estate / Applied AI", role: "Backend lead at OSMOS",
    lead: "A citywide property analysis that runs in about a day.",
    brief: "When I joined Conin, the project was over budget and behind schedule. Aaron needed to screen 12 million rows of NYC residential property data, each with 1,200 columns. A citywide run was estimated at 31 days, and when it stalled, the team couldn’t tell why.",
    decisions: [
      { title: "Make the fields comparable.", text: "With 1,200 columns per row, a screening rule was only useful if its inputs meant the same thing across files. I standardized the CSV fields in Postgres and deduplicated the records so each run started with a consistent set of properties." },
      { title: "Separate rules from reasoning.", text: "We preprocessed the properties against 37 rules before asking Claude for an investment thesis. The model could focus on the qualifying properties, and we could validate what it returned." },
    ],
    outcome: "The revised pipeline finished a citywide analysis in about 24 hours. Aligning the property codes eliminated most false positives, according to Aaron. I also fixed the Stripe setup, and within a couple of months he had the product running.",
    caption: "Conin’s New York City property map",
  },
  {
    imageSize: [600, 1300],
    slug: "crawler", name: "Crawler", category: "Consumer / Mobile", role: "Backend lead at OSMOS",
    lead: "Helping New Yorkers find a happy hour worth walking to.",
    brief: "When I joined Crawler through OSMOS, paid ads brought in users, but few stuck around. The app averaged 300 to 500 monthly active users. The team had no development or staging environment, and the production database no longer matched the schema in code.",
    decisions: [
      { title: "Make the backend reproducible.", text: "I brought the local Docker setup in line with the services the app relied on. The team could reproduce backend issues and test changes before shipping them to phone users." },
      { title: "Move notifications off the request.", text: "I separated notification delivery into a BullMQ queue backed by Redis. The work of sending a notification could run independently of the request serving the app." },
    ],
    outcome: "A mobile engineer and I rebuilt the app in six weeks and relaunched it on January 26, 2026. About ten months later, more than 10,000 people a month were using Crawler to explore NYC happy hours.",
    outcomeLink: { label: "4.9 out of 5 from 200+ U.S. App Store ratings", href: CRAWLER_APP_STORE },
    caption: "Crawler’s map and venue discovery on mobile",
  },
  {
    imageSize: [1450, 705],
    cover: { src: "/assets/images/projects/knoxlabs-orders.webp", width: 1500, height: 626, alt: "The Knoxlabs order dashboard showing hardware in transit and provisioning" },
    slug: "knoxlabs", name: "Knoxlabs", category: "XR hardware / B2B commerce", role: "Product engineer",
    lead: "Moving a $600K annual ordering workflow out of the inbox.",
    brief: "A single VR hardware order could take 20 to 30 Slack messages and emails. Taron wanted partners to place and track their own orders so his fulfillment team could focus on preparing shipments.",
    decisions: [
      { title: "Put a prototype in the buyer’s hands.", text: "Taron walked us through the ordering process in one 30-minute call. Two weeks later, we had a working prototype. My development partner and I iterated with his solutions engineer and launched the MVP in three months." },
      { title: "Give the buyer a choice at the door.", text: "The portal distinguishes between buyers who know the hardware they need and buyers who still want help choosing it. Both paths start an order the team can track." },
      { title: "Meet partners where they sell.", text: "I connected order management with HubSpot and made the ordering module embeddable. Vendors could offer the same workflow on their own sites." },
    ],
    outcome: "The portal processed more than $100,000 in sales in its first month. Partners placed orders themselves, and the fulfillment team could prepare the hardware without the back-and-forth that used to come with every order.",
    caption: "Getting started in the Knoxlabs ordering portal",
  },
  {
    imageSize: [600, 1300],
    slug: "muffin", name: "Muffin", category: "Consumer / Food discovery", role: "Co-founder & product engineer",
    cover: { src: "/assets/images/profile/muffin-at-la-tech-week.webp", width: 1280, height: 720, alt: "The Muffin team demonstrating the app at LA Tech Week" },
    lead: "A food discovery app that starts with the dish.",
    brief: "A restaurant name tells you where you could go. A photo of a dish helps you decide what you actually want to eat. Muffin, my first startup, built personalized recommendations around that moment.",
    decisions: [
      { title: "Put the food on screen.", text: "The mobile feed gives each dish the full screen. Someone deciding what to eat can start with the food itself and explore from there." },
      { title: "Take the app into the room.", text: "We brought Muffin to LA Tech Week. As a co-founder I got to stand next to the product and watch people try it for themselves." },
    ],
    outcome: "We built a working mobile discovery experience around personalized food recommendations. Muffin was my first experience taking a product from an idea to a live demo as a founder.",
    caption: "Muffin’s dish discovery feed on mobile",
  },
  {
    imageSize: [1450, 761],
    slug: "clearthinker", name: "ClearThinker", category: "Education / Applied AI", role: "Product engineer",
    lead: "A game that turns the day’s headlines into a lesson in reasoning.",
    brief: "A student can memorize the name of a logical fallacy and still miss it in a social post. ClearThinker puts the argument on screen and asks the student to identify what went wrong.",
    decisions: [
      { title: "Use a familiar format.", text: "Claude generates fictional social posts inspired by current headlines. Each round asks which fallacy the post illustrates and gives the player several plausible answers." },
      { title: "Explain the answer.", text: "Each question pairs the choice with an explanation. Students can see how a particular argument works and carry that reasoning into the next round." },
    ],
    outcome: "The ClearThinker quiz recorded 100,000 plays in its first month. Each round gave players a new argument to test and an explanation they could take into the next one.",
    caption: "A round of the ClearThinker Challenge",
  },
];

export const CONIN_FLOW = ["NYC property files", "Standardize & deduplicate", "Apply 37 rules", "Generate & validate thesis"];

export const DX_FLOW = ["Record the visit", "Select clinical findings", "Draft the HPI", "Practitioner review"];
export const ARCHIVE_INTRO = `${ALL_CLIENTS.length} client products and ${STARTUPS.entries.length} of my own. From clinical charting to finding a happy hour around the corner.`;

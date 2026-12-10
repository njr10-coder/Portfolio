/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   Everything below is SAMPLE data about a made-up person. Replace it all.
   Files to replace are listed in SETUP-GUIDE.md (public/ folder).
   ===================================================================== */

export const profile = {
  name: "Neymar Jr",
  first: "Neymar",
  role: "Student",
  stack: ["HTML", "CSS", "JavaScript", "Python", "C"],
  location: "Kathmandu, Nepal",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "UTC",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "UTC",
  intro:
    "I build and own web products end to end: clean interfaces, reliable APIs and the cloud setup that keeps them running.",
  links: {
    github: "https://github.com/njr10-coder",
    linkedin: "https://www.linkedin.com/in/your-handle/",
    email: "you@example.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "https://your-site.example.com",
  title: "Neymar Jr · Full Stack Engineer",
  description: "Sample portfolio of a full stack engineer. Replace this with one or two sentences about you.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Neymar Jr",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to work",
  headline: "I build the systems behind products people rely on.",
  work: {
    heading: "Three problems I owned end to end.",
    intro: "Sample case studies. Show the problem, your design and the numbers that changed.",
  },
  projects: {
    heading: "Things I build after hours.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I reach for.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé, take my card or stamp your way to LinkedIn.",
  deskNote: "Open to Full Stack, Backend & Software Engineer roles",
  deskNoteSmall: "Remote · Your City",
  photoCaption: "Your City, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "Full Stack Engineer with a few years of experience building and owning production web products. I care about systems that are fast, observable and easy for the next person to work on.",
    "Add a second short paragraph about how you got into this field and what you enjoy doing.",
  ],
  values: [
    "Measure first. Start with a number and end with a better one.",
    "Own it end to end: UI, API, database, deploys and alerts.",
    "Leave things easier for the next person: logs, docs, readable code.",
    "Understand the business: know why a feature matters, not just how.",
  ],
  /** Set to "" to hide */
  award: "1st place, Example Hackathon (20+ teams)",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "speed", value: "3x faster pages" },
    { key: "costs", value: "-40% cloud bill" },
    { key: "bugs", value: "-60% incidents" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "8h → 20m", label: "nightly job runtime" },
  { value: "−50%", label: "manual reporting time" },
  { value: "−60%", label: "incident response time" },
  { value: "5+", label: "projects on automated CI/CD" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "documents",
    tag: "Document AI",
    title: "Reading messy files so people don't have to.",
    summary: "A document pipeline that pulls clean data out of poor-quality uploads.",
    problem: "A team was re-typing data from scanned files because automatic reading was unreliable.",
    approach: [
      "Cleaned up uploads (rotation, contrast, crop) before reading them",
      "Scored confidence per field so only doubtful fields go to a person",
      "Connected the pipeline to the existing review screen",
    ],
    result: [
      { value: "−60%", label: "manual review" },
      { value: "−40%", label: "operations effort" },
    ],
    stack: ["Python", "Node.js", "OCR", "PostgreSQL"],
    diagram: [
      { label: "Upload", kind: "in" },
      { label: "Clean up", kind: "aws" },
      { label: "OCR", kind: "ai" },
      { label: "Confidence check", kind: "aws" },
      { label: "Verified record", kind: "out" },
    ],
  },
  {
    id: "reports",
    tag: "Automation · LLM",
    title: "Reports written in minutes.",
    summary: "Automatic draft reports built on top of regularly refreshed data.",
    problem: "People spent hours assembling the same report, and the data refresh re-downloaded everything each time.",
    approach: [
      "Changed the data refresh to fetch only what is new",
      "Structured the data into prompts with fixed sections",
      "Generated drafts for people to review instead of write",
    ],
    result: [
      { value: "−50%", label: "reporting time" },
      { value: "4h → 1h", label: "data refresh" },
    ],
    stack: ["Python", "LLM APIs", "Node.js", "PostgreSQL"],
    diagram: [
      { label: "Source data", kind: "in" },
      { label: "Incremental sync", kind: "aws" },
      { label: "Data store", kind: "db" },
      { label: "LLM draft", kind: "ai" },
      { label: "Final report", kind: "out" },
    ],
  },
  {
    id: "reliability",
    tag: "Backend · Reliability",
    title: "An eight-hour job that takes twenty minutes.",
    summary: "Query tuning, a concurrent task runner and real-time alerts.",
    problem: "A nightly job ran for hours, background tasks failed silently and users noticed problems first.",
    approach: [
      "Rewrote and indexed the slowest database queries",
      "Built a task runner with concurrency and retries",
      "Added logging and chat alerts for failures",
    ],
    result: [
      { value: "8h → 20m", label: "job runtime" },
      { value: "−80%", label: "failed jobs" },
      { value: "−60%", label: "incident response" },
    ],
    stack: ["MySQL", "Node.js", "AWS Lambda", "Slack API"],
    diagram: [
      { label: "Scheduler", kind: "in" },
      { label: "Task runner", kind: "aws" },
      { label: "Database", kind: "db" },
      { label: "Monitoring", kind: "aws" },
      { label: "Alert", kind: "out" },
    ],
  },
];

/** First entry = your current/main job. The rest = education and courses. */
export const experience = [
  {
    role: "Full Stack Developer",
    company: "Example Company",
    period: "2023 – Present",
    place: "Remote",
    points: [
      "Built and owned customer-facing product features",
      "Server-rendered pages: faster load times and more organic traffic",
      "Added recommendations and filters that lifted conversion",
      "Cached API calls to cut backend load",
      "Automated deployments across several projects",
    ],
  },
  {
    role: "Web Development Programme",
    company: "Example Academy",
    period: "2022",
    place: "Online",
    points: ["Built a full-stack app with sign-in, payments and a dashboard"],
  },
  {
    role: "Bachelor's Degree",
    company: "Example University",
    period: "2021",
    place: "Your City",
    points: ["Replace with your degree and anything worth mentioning"],
  },
];

/** The first project gets the large card. image: "" shows a built-in chat mock-up. */
export const projects = [
  {
    title: "Team Chat",
    tag: "Featured · Real-time AI",
    description: "A group chat with an assistant in the room that answers questions and recaps long threads.",
    stack: ["React", "TypeScript", "Socket.IO", "Node.js"],
    repo: "https://github.com/your-username/team-chat",
    live: "",
    image: "",
  },
  {
    title: "Time Tracker",
    tag: "Frontend · Productivity",
    description: "Timers, projects and simple expense tracking for small teams.",
    stack: ["React", "TypeScript", "CSS"],
    repo: "https://github.com/your-username/time-tracker",
    live: "",
    image: "/images/project-sample.png",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Neymar Jr", sub: "Full Stack Engineer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Problems I owned", color: "#8a6420" },
  projects: { title: "Projects", sub: "Built after hours", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's build something", color: "#8f5a1e" },
};

/** The roadmap. 8 entries looks best. The first 4 and the rest fill two book pages. */
export const journey = [
  { year: "2017", title: "Started studying", place: "Example University", text: "Where it began and what you learned.", tag: "Education" },
  { year: "2020", title: "First job", place: "Example Business", text: "Your first taste of real work.", tag: "First job" },
  { year: "2021", title: "Took the lead", place: "Example Business", text: "Something you were responsible for.", tag: "Leadership" },
  { year: "2022", title: "Switched to code", place: "Example Academy", text: "The turning point into software.", tag: "Turning point" },
  { year: "2023", title: "Full Stack Developer", place: "Example Company", text: "Owning features from interface to database.", tag: "Engineering" },
  { year: "2024", title: "Shipped what matters", place: "Example Company", text: "Your biggest results, with numbers.", tag: "Impact" },
  { year: "2026", title: "Side project", place: "Personal", text: "Something you built because you wanted to.", tag: "Building" },
  { year: "Next", title: "Your team?", place: "Full Stack · Backend", text: "Say what you are looking for.", tag: "Open to work" },
];

export const moreRepos = [
  { name: "Weather App", note: "Local weather with a typed API layer" },
  { name: "Chat Bot", note: "A small bot with commands and games" },
  { name: "Issue Tracker API", note: "REST API with authentication" },
  { name: "Online Store", note: "Cart and checkout practice build" },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "Redux Toolkit", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "Python", "REST APIs", "Socket.IO"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Query optimisation"] },
  { group: "Cloud & DevOps", items: ["AWS", "Docker", "CI/CD", "Monitoring"] },
  { group: "AI & Automation", items: ["LLM APIs", "OCR", "Web scraping", "Integrations"] },
];

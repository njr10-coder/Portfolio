import { assetUrl } from "./assets";

/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   All content below comes from Neymar Jr's own details (Dec 2026).
   Nothing here is invented: no sample numbers, jobs, awards or links.
   Files replaced for you are listed in SETUP-GUIDE.md (public/ folder).
   ===================================================================== */

export const profile = {
  name: "Neymar Jr",
  first: "Neymar",
  role: "Student | Aspiring Web Developer",
  stack: ["HTML", "CSS", "JavaScript", "C", "Python"],
  location: "Ktm, Nepal",
  /** IANA time zone for Kathmandu, Nepal */
  timezone: "Asia/Kathmandu",
  /** Short label shown after the clock */
  timezoneLabel: "NPT",
  intro:
    "Student and aspiring web developer. I build clean, interactive web interfaces and I'm deeply learning C and Python along the way.",
  links: {
    github: "https://github.com/njr10-coder",
    /** No LinkedIn profile yet, so the LinkedIn row and stamp are hidden */
    linkedin: "",
    email: "njr@gmail.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: assetUrl("resume.pdf"),
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "https://njr10-coder.github.io/Portfolio",
  title: "Neymar Jr · Student | Aspiring Web Developer",
  description:
    "Portfolio of Neymar Jr, a student and aspiring web developer in Ktm, Nepal, building clean, interactive web interfaces.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Neymar Jr",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to learn",
  headline: "Student today, web developer in the making.",
  /** The featured-work section (browser playground). */
  work: {
    eyebrow: "FEATURED WORK",
    title: "Five projects.",
    titleAccent: "Go play.",
    hint: "Grab them. Throw them. Click one to look inside.",
    /** Text in the little browser address bar */
    url: "github.com/njr10-coder",
    /** Button inside the preview window */
    openLabel: "Open on GitHub ↗",
  },
  /** The about section that sits right after the hero. */
  about: {
    eyebrow: "About",
    heading: "A little about me.",
    lead: "Who I am and how I work.",
  },
  projects: {
    heading: "Projects I build while learning.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I reach for.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, or grab my email and GitHub.",
  deskNote: "Open to learning opportunities · Web development",
  deskNoteSmall: "Ktm, Nepal · Remote friendly",
  photoCaption: "Ktm, Nepal",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "I'm a student and aspiring web developer from Ktm, Nepal. I enjoy building clean, interactive web interfaces and I'm deeply learning C and Python.",
    "I started web development in 2081 BS and have been building small projects since, picking up an HTML, CSS and JavaScript foundation along the way.",
  ],
  values: [
    "Learn by building: every feature I understand started as a small project.",
    "Keep interfaces clean and interactive: simple pages people enjoy using.",
    "Understand the basics first: HTML, CSS and JavaScript done properly.",
    "Keep going deeper: C and Python are my current focus.",
  ],
  /** Set to "" to hide */
  award: "Legacy Responsive Web Design v8 · freeCodeCamp certified",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "built", value: "5 small projects" },
    { key: "learning", value: "C & Python, deeply" },
  ],
};

/** The 4 big numbers under the hero. Left empty on purpose: no verified
    numbers yet, so that strip and the Impact page are hidden. The layout
    and styling for up to 4 items are still there in src/App.tsx. */
export const metrics: { value: string; label: string }[] = [];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" | "web" }[];
};

/** The "Selected work" section is filled with your projects instead of
    invented case studies: problem = what each project is for, approach =
    what was built. Left empty so nothing fake is written. */
export const caseStudies: CaseStudy[] = [];

/** First entry = your current/main focus. The rest = education. */
export const experience = [
  {
    role: "Student · learning web development",
    company: "+2 (Higher Secondary)",
    period: "2083 BS – present",
    place: "Ktm, Nepal",
    points: [
      "Deeply learning C and Python alongside my +2 studies",
      "Certified in freeCodeCamp's Legacy Responsive Web Design v8",
      "Built 5 small projects with HTML, CSS and JavaScript",
    ],
  },
  {
    role: "+2 (Higher Secondary)",
    company: "Higher secondary",
    period: "2083 BS – present",
    place: "Ktm, Nepal",
    points: ["Currently running"],
  },
  {
    role: "SEE (Secondary Education Examination)",
    company: "Completed",
    period: "2081 BS",
    place: "Ktm, Nepal",
    points: ["SEE completed in 2081 BS"],
  },
];

/** The first project gets the large card. Every project has its own
    generated mock-up image in /images/projects/. */
export const projects = [
  {
    title: "Search Hub",
    tag: "Featured · Glassmorphic dashboard",
    description:
      "A centralized, glassmorphic dashboard offering quick access to popular platforms and AI tools.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/njr10-coder",
    live: "",
    image: assetUrl("images/projects/search-hub.png"),
  },
  {
    title: "Calculator",
    tag: "App · Slate-themed UI",
    description:
      "A responsive calculator combining precise JavaScript logic with a modern slate-themed design.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/njr10-coder",
    live: "",
    image: assetUrl("images/projects/calculator.png"),
  },
  {
    title: "Sign-in Page",
    tag: "UI · Glassmorphism",
    description:
      "An interactive, glassmorphic sign-in interface with animated transitions and real-time password validation.",
    stack: ["HTML", "CSS"],
    repo: "https://github.com/njr10-coder",
    live: "",
    image: assetUrl("images/projects/signin.png"),
  },
  {
    title: "Quiz",
    tag: "App · JavaScript",
    description: "A browser quiz app built with JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/njr10-coder",
    live: "",
    image: assetUrl("images/projects/quiz.png"),
  },
  {
    title: "To-Do List App",
    tag: "App · Productivity",
    description: "A browser to-do list for keeping track of tasks and marking them off.",
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/njr10-coder",
    live: "",
    image: assetUrl("images/projects/todolist.png"),
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Neymar Jr", sub: "Student | Aspiring Web Developer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Things I've built", color: "#8a6420" },
  projects: { title: "Projects", sub: "Built while learning", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's build something", color: "#8f5a1e" },
};

/** The roadmap, in Bikram Sambat years as given: 2081 and 2083. */
export const journey = [
  { year: "2081", title: "Completed SEE", place: "School", text: "Finished the Secondary Education Examination.", tag: "Education" },
  { year: "2081", title: "Started web development", place: "Self-taught", text: "Began learning to build for the web: HTML, CSS and JavaScript.", tag: "First step" },
  { year: "2081–2083", title: "Created projects", place: "Personal", text: "Calculator, to-do list, quiz, sign-in page and Search Hub.", tag: "Building" },
  { year: "2083", title: "freeCodeCamp certified", place: "freeCodeCamp", text: "Earned the Legacy Responsive Web Design v8 certification.", tag: "Certification" },
  { year: "2083 – now", title: "+2 running", place: "Higher secondary", text: "Currently running.", tag: "Education" },
  { year: "Now", title: "Deeply learning C and Python", place: "Self-taught", text: "Going deeper into programming fundamentals with C and Python.", tag: "Learning" },
  { year: "Next", title: "Your team?", place: "Web development", text: "Open to learning opportunities where I can grow.", tag: "Open to learn" },
];

export const moreRepos = [
  { name: "C Programming", note: "A site with C programs: question, source code and output" },
  { name: "iloveyou", note: "A fun little HTML/CSS/JS page" },
];

export const skills = [
  { group: "Web", items: ["HTML", "CSS", "JavaScript"] },
  { group: "Programming", items: ["C", "Python"] },
  { group: "Tools", items: ["Git", "GitHub"] },
];


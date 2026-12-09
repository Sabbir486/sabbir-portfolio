/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH
 *  Every piece of content on the site lives here. Edit this file to update the
 *  portfolio — no UI component needs to change.
 *  Search for "TODO" to find the links that still need real URLs.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ───────────────────────────── Types ───────────────────────────── */

export type SocialKind = "github" | "email" | "linkedin" | "scholar";

export interface SocialLink {
  kind: SocialKind;
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface SnapshotItem {
  label: string;
  value: string;
  detail?: string;
}

export interface Publication {
  title: string;
  authors: string[];
  /** Must match one entry in `authors` exactly — it is rendered in bold. */
  highlightAuthor: string;
  venueShort: string;
  venueFull: string;
  date: string;
  summary: string;
  impact: string[];
  paperUrl: string;
  bibtex: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  current?: boolean;
  detail?: string;
  score?: string;
}

export type ProjectCategory = "Full-Stack & Web" | "Database & Systems";

export interface Project {
  title: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
}

export type SkillIcon = "code" | "brain" | "database" | "wrench";

export interface SkillGroup {
  title: string;
  icon: SkillIcon;
  items: string[];
}

export type ContactPurpose =
  | "Research Collaboration"
  | "Job Opportunity"
  | "General";

/* ───────────────────────────── Profile ───────────────────────────── */

export const profile = {
  name: "Sabbir Ahmed",
  initials: "SA",
  status: "Open to AI/ML Research Collaborations & Data Science Roles",
  headline: "M.Sc. Student in CSE (Data Science) & AI/ML Research Assistant",
  bio: "Driven by curiosity about how intelligent systems solve real-world problems, I focus on Artificial Intelligence, Machine Learning, and Deep Learning—bridging rigorous academic research with practical, scalable computational solutions.",
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Data Science",
    "Predictive Modeling",
    "Database Systems",
  ],
  email: "sabbirahmed46486@gmail.com",
  phone: "+8801879775995",
  location: "Dhaka, Bangladesh",
  /** Served from /public. Replace the placeholder PDF with the real CV (same file name). */
  cvPath: "/Resume_SABBIR_AHMED.pdf",
  /** Profile photo in /public. If it is missing, the "SA" monogram is shown instead. */
  photo: "/profile.jpg",
  /** Used for canonical URLs and OpenGraph. Override with NEXT_PUBLIC_SITE_URL at build time. */
  siteUrl: "https://sabbir486.github.io", // TODO: paste the final deployed URL (Vercel or GitHub Pages)
  seoDescription:
    "Sabbir Ahmed — M.Sc. student in CSE (Data Science) at BRAC University and AI/ML Research Assistant at Elite Research Lab. IEEE IATMSI 2025 author working on machine learning, deep learning and data science.",
} as const;

export const socials: SocialLink[] = [
  { kind: "github", label: "GitHub", href: "https://github.com/sabbir486" },
  { kind: "email", label: "Email", href: `mailto:${profile.email}` },
  // TODO: paste your LinkedIn profile URL, e.g. "https://www.linkedin.com/in/<handle>"
  { kind: "linkedin", label: "LinkedIn", href: "#TODO-linkedin" },
  // TODO: paste your Google Scholar profile URL, e.g. "https://scholar.google.com/citations?user=<id>"
  { kind: "scholar", label: "Google Scholar", href: "#TODO-scholar" },
];

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const snapshot: SnapshotItem[] = [
  {
    label: "Current Affiliation",
    value: "BRAC University (M.Sc. in CSE)",
    detail: "Elite Research Lab",
  },
  { label: "Publication", value: "IEEE IATMSI 2025" },
  { label: "B.Sc. CGPA", value: "3.80 / 4.00", detail: "AIUB" },
  { label: "Location", value: "Dhaka, Bangladesh" },
];

/* ───────────────────────────── Research ───────────────────────────── */

export const publications: Publication[] = [
  {
    title: "Machine Learning Models for Predicting Olympic Medal Outcomes",
    authors: [
      "Raiyan Sayeed",
      "Mohammed Tanvir Hassan",
      "Md Naimur Rahman",
      "Faiza Binte Zaman",
      "Sabbir Ahmed",
      "Md Saef Ullah Miah",
    ],
    highlightAuthor: "Sabbir Ahmed",
    venueShort: "IEEE IATMSI 2025",
    venueFull:
      "Proceedings of the 2025 IEEE International Conference on Interdisciplinary Approaches in Technology and Management for Social Innovation (IATMSI), Vol. 3, pp. 1–6, March 2025.",
    date: "March 2025",
    summary:
      "Designed an end-to-end evaluation pipeline analyzing 128 years of historical Olympic records (1896–2024), implementing and benchmarking 13 supervised machine learning models with feature extraction and hyperparameter tuning.",
    impact: ["128 Years Olympic Dataset (1896–2024)", "13 Benchmarked ML Models"],
    // TODO: paste the IEEE Xplore / DOI link of the paper
    paperUrl: "#TODO-paper-url",
    // TODO: add `doi = {...}` once the DOI is available
    bibtex: `@inproceedings{sayeed2025olympic,
  author    = {Sayeed, Raiyan and Hassan, Mohammed Tanvir and Rahman, Md Naimur and Zaman, Faiza Binte and Ahmed, Sabbir and Miah, Md Saef Ullah},
  title     = {Machine Learning Models for Predicting Olympic Medal Outcomes},
  booktitle = {Proceedings of the 2025 IEEE International Conference on Interdisciplinary Approaches in Technology and Management for Social Innovation (IATMSI)},
  volume    = {3},
  pages     = {1--6},
  year      = {2025},
  month     = mar,
  publisher = {IEEE}
}`,
  },
];

/* ───────────────────────── Experience & Education ───────────────────────── */

export const experience: ExperienceItem[] = [
  {
    role: "Research Assistant",
    organization: "Elite Research Lab",
    period: "September 2026 – Present",
    location: "Cedarcroft Rd, Queens, NY, USA",
    current: true,
    points: [
      "Conducting applied research in Artificial Intelligence, Machine Learning, and Data Science; designing experimental pipelines, analyzing datasets, and co-authoring scholarly publications.",
    ],
  },
  {
    role: "IT Executive, Intern",
    organization: "QBIX IT",
    period: "Sep 2025 – Nov 2025",
    location: "Dhaka, Bangladesh",
    points: [
      "Provided technical support, ensured smooth execution of internal systems, and collaborated across teams to manage operational IT workflows.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "M.Sc. in Computer Science and Engineering (Major in Data Science)",
    institution: "BRAC University",
    period: "Oct 2026 – Ongoing",
    current: true,
    detail: "Faculty of Science and Technology",
  },
  {
    degree: "B.Sc. in Computer Science & Engineering (CSE)",
    institution: "American International University-Bangladesh (AIUB)",
    period: "Jan 2022 – Apr 2026",
    score: "CGPA: 3.80 / 4.00",
  },
  {
    degree: "Higher Secondary Certificate (HSC), Science",
    institution: "Government Science College",
    period: "Jun 2018 – Jun 2020",
    score: "GPA: 5.00 / 5.00",
  },
  {
    degree: "Secondary School Certificate (SSC), Science",
    institution: "Dhaka Shiksha Board Laboratory School and College",
    period: "Jan 2016 – Mar 2018",
    score: "GPA: 5.00 / 5.00",
  },
];

/* ───────────────────────────── Projects ───────────────────────────── */

export const projectCategories = ["All", "Full-Stack & Web", "Database & Systems"] as const;
export type ProjectFilter = (typeof projectCategories)[number];

export const projects: Project[] = [
  {
    title: "Airport Management System",
    category: "Full-Stack & Web",
    description:
      "Full-stack web application for airport operations featuring separate Admin and Customer portals. Designed the UI/UX in Figma and developed the complete Customer-facing module using MVC architecture.",
    highlights: ["UI/UX design in Figma", "Owned the Customer portal (MVC)"],
    tech: ["JavaScript", "PHP", "MVC", "HTML5", "CSS3", "Figma"],
    githubUrl: "https://github.com/sabbir486", // TODO-repo: paste the exact repository URL
    demoUrl: "#TODO-demo", // TODO: paste the live demo URL
  },
  {
    title: "PH Tube",
    category: "Full-Stack & Web",
    description:
      "Responsive video-streaming web interface built with component-based architecture, dynamic client-side state management, category filtering, and reusable UI components.",
    highlights: ["Component-based architecture", "Client-side state & filtering"],
    tech: ["JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
    githubUrl: "https://github.com/sabbir486", // TODO-repo: paste the exact repository URL
    demoUrl: "#TODO-demo", // TODO: paste the live demo URL
  },
  {
    title: "E-Commerce Database Management System",
    category: "Database & Systems",
    description:
      "Relational database architecture for an e-commerce platform. Engineered the Entity-Relationship (ER) diagram, applied database normalization, and wrote optimized SQL queries.",
    highlights: ["ER modelling & normalization", "Optimized SQL queries"],
    tech: ["Oracle Database", "SQL", "DBMS", "ER-Diagram", "Normalization"],
    githubUrl: "https://github.com/sabbir486", // TODO-repo: paste the exact repository URL
  },
];

/* ───────────────────────────── Skills ───────────────────────────── */

export const skills: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "code",
    items: ["Python", "C++", "JavaScript", "SQL", "HTML5", "CSS3", "Streamlit"],
  },
  {
    title: "Machine Learning & Data Science",
    icon: "brain",
    items: ["PyTorch", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    title: "Databases",
    icon: "database",
    items: ["Oracle Database", "MySQL"],
  },
  {
    title: "Research & Developer Tools",
    icon: "wrench",
    items: ["LaTeX", "Git", "GitHub", "Jupyter Notebook", "Visual Studio", "Figma"],
  },
];

/* ───────────────────────────── Contact ───────────────────────────── */

export const contactPurposes: ContactPurpose[] = [
  "Research Collaboration",
  "Job Opportunity",
  "General",
];

/** Helper: true for links that are still placeholders (rendered as disabled). */
export const isPlaceholder = (href?: string) => !href || href.startsWith("#TODO");

/** Prefixes public assets with the GitHub Pages base path when one is set. */
export const withBasePath = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

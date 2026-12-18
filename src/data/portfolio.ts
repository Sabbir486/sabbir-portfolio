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

export interface EducationDetails {
  /** Thesis / major focus, shown as a paragraph. */
  focus?: string;
  /** Relevant coursework, shown as tags. */
  coursework?: string[];
  /** Extra academic highlights, shown as a list. */
  highlights?: string[];
}

export interface EducationItem {
  institution: string;
  /** Accent line under the institution, e.g. "Master of Science (M.Sc.) · …". */
  degree: string;
  period: string;
  location: string;
  /** Pill on the top-right of the card, e.g. "Ongoing" or "CGPA: 3.80 / 4.00". */
  badge: string;
  current?: boolean;
  /** Secondary monospace line under the degree. */
  subtitle?: string;
  /** Footer note shown with an award icon. */
  highlight?: string;
  /** Optional institution logo in /public (e.g. "/logos/bracu.png"). Falls back to a graduation-cap icon. */
  logoUrl?: string;
  /** Content of the "Academic Details" drawer. The button is hidden when omitted. */
  details?: EducationDetails;
}

export type ProjectCategory = "AI/ML & Data Science" | "Full-Stack & Web" | "Database & Systems";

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

export type AchievementCategory =
  | "Publication"
  | "Award"
  | "Competition"
  | "Certification"
  | "Internship";

export interface Achievement {
  title: string;
  issuer: string;
  /** Free-form display date, e.g. "12 Jun 2022". */
  date: string;
  category: AchievementCategory;
  /** Keep to 1–2 short sentences. */
  description: string;
  /** Shown as a small "ID: …" pill when set. */
  certificateId?: string;
  /**
   * Certificate file under /public (e.g. "/certificates/file.pdf") or a full URL.
   * Spaces and other special characters are encoded automatically.
   * Leave undefined to hide the "View Certificate" button.
   */
  credentialUrl?: string;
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
  bio: "I am a Research Assistant at Elite Research Lab and an M.Sc. student in Computer Science & Engineering (Data Science) at BRAC University. I earned my B.Sc. in CSE from American International University-Bangladesh (AIUB) with a CGPA of 3.80. My research applies machine learning and deep learning to real-world data problems, with a focus on models that are accurate, interpretable and reproducible.",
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
  siteUrl: "https://sabbir486.github.io/sabbir-portfolio", // GitHub Pages URL (the deploy workflow also sets this)
  seoDescription:
    "Sabbir Ahmed — M.Sc. student in CSE (Data Science) at BRAC University and AI/ML Research Assistant at Elite Research Lab. IEEE IATMSI 2025 author working on machine learning, deep learning and data science.",
} as const;

export const socials: SocialLink[] = [
  { kind: "github", label: "GitHub", href: "https://github.com/Sabbir486" },
  { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/sabbir-ahmed-a442b6301/" },
  { kind: "scholar", label: "Google Scholar", href: "https://scholar.google.com/citations?user=0aQ4i3kAAAAJ&hl=en" },
  { kind: "email", label: "Email", href: `mailto:${profile.email}` },
];

/* ───────────────────────────── Footer ───────────────────────────── */

export const footer = {
  tagline:
    "M.Sc. in CSE (Data Science) student at BRAC University & Research Assistant at Elite Research Lab. Building interpretable ML systems and scalable software.",
  explore: [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  work: [
    { label: "Publications", href: "#research" },
    { label: "Featured Projects", href: "#projects" },
    { label: "Download CV", href: profile.cvPath, download: true },
    { label: "GitHub Profile", href: "https://github.com/Sabbir486" },
  ] as { label: string; href: string; download?: boolean }[],
  availability: "Open to AI/ML Research & Roles",
  specialties: ["AI & Machine Learning", "Data Science", "Software Engineering"],
  copyrightYear: 2026,
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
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
    // Google Scholar entry; swap for the IEEE Xplore / DOI link if you prefer.
    paperUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=0aQ4i3kAAAAJ&citation_for_view=0aQ4i3kAAAAJ:u5HHmVD_uO8C",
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
    institution: "BRAC University",
    degree: "Master of Science (M.Sc.) · Computer Science and Engineering",
    period: "Oct 2026 – Ongoing",
    location: "Dhaka, Bangladesh",
    badge: "Ongoing",
    current: true,
    subtitle: "Major: Data Science | Faculty of Science and Technology",
    logoUrl: undefined, // TODO: e.g. "/logos/bracu.png"
    details: {
      focus:
        "Focus on Machine Learning, Deep Learning, Statistical Modeling, and Data Science research.",
    },
  },
  {
    institution: "American International University-Bangladesh (AIUB)",
    degree: "Bachelor of Science (B.Sc.) · Computer Science & Engineering",
    period: "Jan 2022 – Apr 2026",
    location: "Dhaka, Bangladesh",
    badge: "CGPA: 3.80 / 4.00",
    subtitle: "Faculty of Science and Technology",
    highlight: "Graduated with 3.80 / 4.00 CGPA",
    logoUrl: undefined, // TODO: e.g. "/logos/aiub.png"
    details: {
      coursework: [
        "Algorithms",
        "Data Structures",
        "Artificial Intelligence",
        "Database Management Systems",
        "Software Engineering",
        "Operating Systems",
      ],
    },
  },
  {
    institution: "Government Science College",
    degree: "Higher Secondary Certificate (HSC) · Science Group",
    period: "Jun 2018 – Jun 2020",
    location: "Dhaka, Bangladesh",
    badge: "GPA: 5.00 / 5.00",
    highlight: "Achieved GPA 5.00 / 5.00",
    logoUrl: undefined, // TODO: e.g. "/logos/gsc.png"
  },
  {
    institution: "Dhaka Shiksha Board Laboratory School and College",
    degree: "Secondary School Certificate (SSC) · Science Group",
    period: "Jan 2016 – Mar 2018",
    location: "Dhaka, Bangladesh",
    badge: "GPA: 5.00 / 5.00",
    highlight: "Achieved GPA 5.00 / 5.00",
    logoUrl: undefined, // TODO: e.g. "/logos/dsblsc.png"
  },
];

/* ───────────────────────────── Projects ───────────────────────────── */

export const projectCategories = ["All", "AI/ML & Data Science", "Full-Stack & Web", "Database & Systems"] as const;
export type ProjectFilter = (typeof projectCategories)[number];

export const projects: Project[] = [
  {
    title: "Mental Health Score Predictor",
    category: "AI/ML & Data Science",
    description:
      "Predicts a student's mental health score from social media use, sleep, study and stress habits. A scikit-learn model served through a FastAPI web app.",
    highlights: ["Random Forest regression pipeline", "FastAPI prediction API, deployed live"],
    tech: ["Python", "Scikit-learn", "Pandas", "FastAPI", "Jupyter", "JavaScript"],
    githubUrl: "https://github.com/Sabbir486/DS_Mental_Health_Score",
    demoUrl: "https://project-mental-health-score.onrender.com/",
  },
  {
    title: "Airport Management System",
    category: "Full-Stack & Web",
    description:
      "Full-stack web application for airport operations featuring separate Admin and Customer portals. Designed the UI/UX in Figma and developed the complete Customer-facing module using MVC architecture.",
    highlights: ["UI/UX design in Figma", "Owned the Customer portal (MVC)"],
    tech: ["JavaScript", "PHP", "MVC", "HTML5", "CSS3", "Figma"],
    githubUrl: "https://github.com/Sabbir486", // TODO-repo: paste the exact repository URL
    demoUrl: "#TODO-demo", // TODO: paste the live demo URL
  },
  {
    title: "PH Tube",
    category: "Full-Stack & Web",
    description:
      "Responsive video-streaming web interface built with component-based architecture, dynamic client-side state management, category filtering, and reusable UI components.",
    highlights: ["Component-based architecture", "Client-side state & filtering"],
    tech: ["JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
    githubUrl: "https://github.com/Sabbir486", // TODO-repo: paste the exact repository URL
    demoUrl: "#TODO-demo", // TODO: paste the live demo URL
  },
  {
    title: "E-Commerce Database Management System",
    category: "Database & Systems",
    description:
      "Relational database architecture for an e-commerce platform. Engineered the Entity-Relationship (ER) diagram, applied database normalization, and wrote optimized SQL queries.",
    highlights: ["ER modelling & normalization", "Optimized SQL queries"],
    tech: ["Oracle Database", "SQL", "DBMS", "ER-Diagram", "Normalization"],
    githubUrl: "https://github.com/Sabbir486", // TODO-repo: paste the exact repository URL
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

/* ───────────────────────────── Achievements ───────────────────────────── */

// Certificate files live in public/certificates/. Order here is the display order.
export const achievements: Achievement[] = [
  {
    title: "Certificate of Authorship & Acceptance — IEEE IATMSI-2025",
    category: "Publication",
    issuer: "IEEE MP Section & ABV-IIITM Gwalior, India",
    date: "6–8 March 2025",
    description:
      'Paper titled "Machine Learning Models for Predicting Olympic Medal Outcomes" accepted and presented at the 3rd IEEE International Conference on Interdisciplinary Approaches in Technology and Management for Social Innovation (IEEE IATMSI-2025).',
    credentialUrl: "/certificates/1308 (Authors_Track 5).pdf",
  },
  {
    title: "Inter University Research Proposal & Datathon 2026",
    category: "Competition",
    issuer: "Research & Publication Unit, CSE — University of Asia Pacific (UAP)",
    date: "2026",
    description:
      "Certificate of Achievement awarded for participating in the Inter University Research Proposal & Datathon 2026 organized by the Department of Computer Science and Engineering, UAP.",
    credentialUrl: "/certificates/UAP_Certificate.jpeg",
  },
  {
    title: "IT Essentials — Certificate of Course Completion",
    category: "Certification",
    issuer: "Cisco Networking Academy (via AIUB)",
    date: "12 Jun 2022",
    description:
      "Completed hands-on training in PC hardware, operating systems (Windows, Linux, macOS, mobile), LAN/Internet/cloud configuration, troubleshooting, preventive maintenance, and basic network security.",
    credentialUrl: "/certificates/Cisco-IT Essential-certificate.pdf",
  },
  {
    title: "Data Science Fundamentals",
    category: "Certification",
    issuer: "Ostad",
    date: "2025", // TODO: add the exact month if you like
    certificateId: "C22075",
    description:
      "Certificate of Completion for successfully completing the Data Science Fundamentals course.",
    credentialUrl: "/certificates/Sabbir Ahmed-Data Science Foundations 1-C22075.pdf",
  },
  {
    title: "Fundamentals of Python for Web Development",
    category: "Certification",
    issuer: "Ostad",
    date: "2025", // TODO: add the exact month if you like
    certificateId: "C12228",
    description:
      "Certificate of Completion for successfully completing the Fundamentals of Python for Web Development course.",
    credentialUrl: "/certificates/Ostad-python web fundamentals 1-C12228.pdf",
  },
  {
    title: "Certificate of Internship — IT Executive",
    category: "Internship",
    issuer: "QBIX IT",
    date: "30 August – 30 November 2025",
    description:
      "Completed internship as an IT Executive at QBIX IT, contributing to internal IT operations, technical support, and cross-team workflows.",
    credentialUrl: "/certificates/Internship_Certificate.pdf",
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

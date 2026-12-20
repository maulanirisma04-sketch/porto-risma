
/**
 * All portfolio content is managed in this file.
 * Edit the text, links, and data here without modifying the components.
 */

export const profile = {
  name: "Risma Maulani",
  initials: "RISMA",
  location: "Bandung, Indonesia",
  email: "maulanirisma04@gmail.com",
  linkedin: "https://www.linkedin.com/in/risma-maulani-b021b32b1/",
  headline: "Information Systems Graduate | System Analysis | Data & Administration",
  heroDescription:
    "Bachelor's degree in Information Systems with experience in system analysis, business process documentation, data management, and digital marketing.",
  summary:
    "An Information Systems graduate with internship experience in System Analysis and Marketing & Sales Support, as well as professional experience in operational administration and digital marketing. Experienced in system requirements analysis, business process documentation, manual system testing, data management, and digital content creation.",
  cvPath: "/cv-risma.pdf",
  photoPath: "/IMG_1161.JPG" as string | null,
  siteUrl: "https://risma-maulani.vercel.app",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export type CompetencyIcon = "laptop" | "file" | "database" | "megaphone";

export const competencies: {
  title: string;
  description: string;
  icon: CompetencyIcon;
}[] = [
  {
    title: "Information Systems & Technology",
    description:
      "Fundamental knowledge of web-based information system development using Laravel, PHP, and MySQL.",
    icon: "laptop",
  },
  {
    title: "System Analysis & Documentation",
    description:
      "System requirements analysis, Software Requirements Specification (SRS), flowcharts, use case diagrams, and manual testing.",
    icon: "file",
  },
  {
    title: "Data Processing & Administration",
    description:
      "Data management, record keeping, reporting, and operational administration using Microsoft Excel.",
    icon: "database",
  },
  {
    title: "Digital Marketing & Content Creation",
    description:
      "Creating digital content and promotional materials for social media using Canva and CapCut.",
    icon: "megaphone",
  },
];

export const education = {
  degree: "Bachelor of Information Systems",
  school: "STMIK AMIKBANDUNG",
  graduationYear: "2026",
};

export type Experience = {
  company: string;
  position: string;
  period: string;
  responsibilities: string[];
};

export const experiences: Experience[] = [
  {
    company: "The Alpha Indonesia",
    position: "Admin & Marketing Staff",
    period: "September 2026 – November 2026",
    responsibilities: [
      "Managed and updated student data records.",
      "Handled administrative processes for new student registrations.",
      "Recorded and managed student payment information.",
      "Supported operational administration and online and offline marketing activities.",
      "Managed social media accounts and created digital content for marketing purposes.",
    ],
  },
  {
    company: "PT USSI",
    position: "Marketing & Sales Support Intern",
    period: "September 2025 – March 2026",
    responsibilities: [
      "Prepared product documentation and customer support materials, including user manuals, user journeys, product knowledge, and flowcharts.",
      "Followed up with prospective customers and documented their information and requirements.",
      "Assisted customer support by providing product and service information and supporting bug report handling.",
      "Created product documentation and promotional materials using digital tools.",
      "Supported training activities and coordinated related administrative requirements.",
    ],
  },
  {
    company: "Digyta – PT Digital Agensi Nusantara",
    position: "System Analyst Intern",
    period: "February 2025 – June 2025",
    responsibilities: [
      "Analyzed user requirements and business processes to support system development.",
      "Prepared system documentation, including Software Requirements Specification (SRS), flowcharts, use case diagrams, and data structures.",
      "Performed manual system testing to ensure functionality met user requirements.",
      "Supported documentation and communication between user requirements and the development team.",
    ],
  },
];

export type ProjectLink = {
  label: string;
  href: string;
  kind: "github" | "document" | "spreadsheet" | "instagram" | "website";
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  role?: string;
  tools: string[];
  links: ProjectLink[];
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "brighton-english-center-website",
    title: "BRIGHTON English Center Website",
    category: "Web Development & UI/UX Design",
    description:
      "A responsive, multi-page website for an English language learning center, presenting its programs, curriculum, instructors, and registration information in a clear and welcoming digital experience.",
    details: [
      "Designed the website structure to introduce the academy, its learning approach, English programs for different age groups, and professional English for hospitality.",
      "Organized curriculum information around CEFR-aligned learning levels, alongside instructor profiles, FAQs, and contact information.",
      "Included a frontend registration form with input validation and demo submission feedback.",
    ],
    role: "Personal Project",
    tools: ["Claude","GitHub","Vercel"],
    links: [
      {
        label: "View Live Demo",
        href: "https://compro-brown.vercel.app/",
        kind: "website",
      },
    ],
    note: "The registration form is presented as a frontend demo and does not represent a live database submission.",
  },
  {
    slug: "horizon-caffee-management-system",
    title: "HORIZON CAFFEE – Cafe Management System",
    category: "Business Management Information System",
    description:
      "A web-based management system designed to support cafe operations, bringing sales, menu management, inventory, and financial monitoring into one platform.",
    details: [
      "Includes operational modules for point-of-sale transactions, menu management, and sales across dine-in and food delivery platforms.",
      "Supports inventory and raw material tracking, recipe management, and cost of goods sold (HPP) monitoring.",
      "Provides financial and operational monitoring through cashflow records, profit and loss reporting, employee data, and work-shift management.",
    ],
    role: "Personal Project",
    tools: ["Claude","GitHub","Vercel"],
    links: [
      {
        label: "View Live Demo",
        href: "https://lively-jelly-e7a374.netlify.app/",
        kind: "website",
      },
    ],
  },
  {
    slug: "patient-data-management-system",
    title: "Web-Based Patient Data Management System",
    category: "Information System Development",
    description:
      "A web-based information system designed to manage patient data, visit records, and medical records in a midwife's private practice.",
    details: [
      "Developed as an academic final project to support patient data management and streamline administrative processes in a midwife's private practice.",
      "Built using Laravel, PHP, and MySQL. The source code is available on GitHub.",
    ],
    tools: ["Laravel", "PHP", "MySQL"],
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/maulanirisma04-sketch/skripsi",
        kind: "github",
      },
    ],
  },
  {
    slug: "ibs-lite-cooperative-digitalization",
    title: "IBS Lite – Cooperative Digitalization",
    category: "Business Process & Digitalization",
    description:
      "Supported the development and digitalization of services for financial cooperatives through the IBS Lite project at PT USSI.",
    details: [
      "Contributed to supporting the digitalization of cooperative financial institution services through the IBS Lite project at PT USSI.",
      "My responsibilities focused on Marketing & Sales Support activities, including product documentation, customer support, and coordination.",
    ],
    role: "Marketing & Sales Support Intern",
    tools: [],
    links: [],
    note: "Internal documentation, client information, and confidential company data are not publicly displayed.",
  },
  {
    slug: "system-requirement-specification",
    title: "System Requirement Specification (SRS)",
    category: "System Analysis & Documentation",
    description:
      "System requirements documentation designed to bridge communication between user needs and the development team.",
    details: [
      "Prepared system requirements documentation to translate user needs and business processes into structured technical requirements.",
    ],
    tools: ["SRS", "System Documentation"],
    links: [
      {
        label: "Explore Documentation",
        href: "https://docs.google.com/document/d/1LUrztGOtTLwDYYAaXxJh7IqJQ3yp_4260-dGmCqmDm4/edit",
        kind: "document",
      },
    ],
  },
  {
    slug: "excel-data-processing",
    title: "Excel Data Processing",
    category: "Data Processing & Reporting",
    description:
      "A practical case study involving data processing with Microsoft Excel, including data management, formula implementation, and information organization for analysis.",
    details: [
      "Demonstrates the use of Microsoft Excel for organizing, processing, and analyzing data using formulas and structured data management techniques.",
    ],
    tools: ["Microsoft Excel"],
    links: [
      {
        label: "View Project Documentation",
        href: "https://docs.google.com/document/d/1f23Hx5okaocVqbgetxq-m00JpdQIY_of/edit",
        kind: "document",
      },
    ],
  },
  {
    slug: "software-quality-assurance-testing",
    title: "Software Quality Assurance & Testing",
    category: "Software Testing",
    description:
      "Manual software testing documentation to verify whether application functions meet the specified requirements.",
    details: [
      "Prepared manual testing documentation to evaluate application functionality and verify whether system features operate according to defined requirements.",
    ],
    tools: ["Manual Testing"],
    links: [
      {
        label: "View Project Documentation",
        href: "https://docs.google.com/spreadsheets/d/14KdM2P66J-Obzxj9j-XXXCr4j7NJTPbsoIDoxuCeb5Y/edit",
        kind: "spreadsheet",
      },
    ],
  },
  {
    slug: "digital-marketing-social-media-content",
    title: "Digital Marketing & Social Media Content",
    category: "Digital Marketing & Content Creation",
    description:
      "Created English educational content, promotional materials for learning programs, and visual content for The Alpha Indonesia's social media platforms.",
    details: [
      "Created educational and promotional content for The Alpha Indonesia's social media platforms.",
    ],
    role: "Admin & Marketing Staff",
    tools: ["Educational Content", "Social Media Management", "Canva", "CapCut"],
    links: [
      {
        label: "Check Instagram",
        href: "https://www.instagram.com/the_alpha_id/",
        kind: "instagram",
      },
    ],
    note: "Managed and created Instagram content for The Alpha Indonesia, including content planning, visual design, copywriting, and post preparation. All published posts from the account's initial launch through November 11, 2026, were created by me.",
  },
];

export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "Programming & Database",
    skills: ["PHP", "Laravel", "MySQL", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Data & Administration",
    skills: [
      "Microsoft Excel",
      "Data Processing",
      "Data Management",
      "Reporting",
    ],
  },
  {
    title: "System Analysis & Documentation",
    skills: [
      "System Documentation",
      "Software Requirements Specification (SRS)",
      "Flowcharts",
      "Use Case Diagrams",
      "Manual Software Testing",
    ],
  },
  {
    title: "Creative & Digital Tools",
    skills: ["Canva", "CapCut", "Git", "GitHub"],
  },
];

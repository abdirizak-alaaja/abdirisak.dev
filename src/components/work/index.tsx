import type { ReactNode } from "react";
import { Workflow, type LucideIcon } from "lucide-react";

type Job = {
  date: string;
  position: string;
  company: string;
  companyUrl: string;
  imageUrl: string;
  summary: string;
  achievements: ReactNode[];
};

export const workData: Job[] = [
  {
    date: "Jun 2025 - Present",
    position: "Software Engineer",
    company: "Somcharge",
    companyUrl: "https://somcharge.com",
    imageUrl: "/images/work/somcharge.jpeg",
    summary:
      "Shared power bank company running a nationwide network of IoT charging stations.",
    achievements: [
      "Designed and built the distributed IoT infrastructure behind a nationwide fleet of power bank stations, including optimized gateway services.",
      "Built the IoT and data pipelines that carry fleet data from the stations into the backend.",
      "Developed robust backend infrastructure end to end, through to the customer-facing QR pages on the front end.",
      "Built admin dashboards for tracking company performance and running day-to-day operations.",
    ],
  },
  {
    date: "May 2026 - Nov 2026",
    position: "Software Engineering Intern (Remote)",
    company: "Addrivo",
    companyUrl: "https://addrivo.com",
    imageUrl: "/images/work/addrivo.svg",
    summary:
      "Irish software company behind Daahqaad, a Somali-first social and publishing platform on iOS, Android and the web.",
    achievements: [
      <>
        Built part of the Osmanya learning platform on{" "}
        <a
          href="https://daahqaad.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500"
        >
          Daahqaad
        </a>
        : interactive, Duolingo-style visual lessons that teach users to read
        the Somali Osmanya script.
      </>,
      "Built web tools that streamline internal design visualization and reporting workflows.",
      "Enhanced interface features and improved rendering speed by 30%.",
      "Wrote a Python script that organizes the company's interns and staff by department, sub-team and join date.",
    ],
  },
];

export const educationData = [
  {
    date: "2023 - Present",
    imageUrl: "/images/education/somali-international-university.webp",
    degree: "Bachelor's degree in Computer Science",
    institute: "Somali International University",
  },
];

type Skill = {
  name: string;
  // Logo file in /public/images/skills, or a lucide icon when there is no logo.
  icon: string | LucideIcon;
  invertInDark?: boolean;
};

const skillIcon = (file: string) => `/images/skills/${file}.svg`;

export const skillsData: { category: string; items: Skill[] }[] = [
  {
    category: "Languages",
    items: [
      { name: "Go", icon: skillIcon("go") },
      { name: "JavaScript", icon: skillIcon("javascript") },
      { name: "TypeScript", icon: skillIcon("typescript") },
      { name: "Python", icon: skillIcon("python") },
      { name: "Dart", icon: skillIcon("dart") },
    ],
  },
  {
    category: "Frameworks",
    items: [
      { name: "Next.js", icon: skillIcon("nextjs"), invertInDark: true },
      { name: "React", icon: skillIcon("react") },
      { name: "Tailwind CSS", icon: skillIcon("tailwindcss") },
      { name: "Node.js", icon: skillIcon("nodejs") },
      { name: "Express", icon: skillIcon("express"), invertInDark: true },
      { name: "Flutter", icon: skillIcon("flutter") },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: skillIcon("postgresql") },
      { name: "SQLite", icon: skillIcon("sqlite") },
      { name: "MongoDB", icon: skillIcon("mongodb") },
      { name: "Oracle DB", icon: skillIcon("oracle") },
    ],
  },
  {
    category: "DevOps",
    items: [
      { name: "Docker", icon: skillIcon("docker") },
      { name: "Kubernetes", icon: skillIcon("kubernetes") },
      { name: "Linux", icon: skillIcon("linux") },
      { name: "Git", icon: skillIcon("git") },
      { name: "CI/CD", icon: Workflow },
    ],
  },
];

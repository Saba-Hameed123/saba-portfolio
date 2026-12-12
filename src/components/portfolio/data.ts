import { Github, Globe, Linkedin, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export type Stage = "Learning" | "Exploring" | "Practicing" | "Building Projects" | "Using Daily";

export const skillGroups: {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  skills: { name: string; stage: Stage }[];
}[] = [
  {
    title: "Web Technologies",
    subtitle: "Front-end basics",
    icon: Globe,
    skills: [
      { name: "HTML", stage: "Building Projects" },
      { name: "CSS", stage: "Building Projects" },
      { name: "JavaScript", stage: "Learning" },
    ],
  },
  {
    title: "Cyber Security",
    subtitle: "Security fundamentals",
    icon: ShieldCheck,
    skills: [{ name: "Cyber Security Fundamentals", stage: "Learning" }],
  },
  {
    title: "Tools & Workflow",
    subtitle: "Everyday tools",
    icon: Wrench,
    skills: [
      { name: "GitHub", stage: "Learning" },
      { name: "Netlify", stage: "Learning" },
      { name: "AI-Assisted Development", stage: "Exploring" },
    ],
  },
];

export const interests = ["Cyber Security", "Networking", "Web Development"];

export const socialLinks: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "GitHub", href: "https://github.com/Saba-Hameed123", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/saba-hameed-66499241a",
    icon: Linkedin,
  },
];

export const projectRepoLink = "https://github.com/Saba-Hameed123/saba-portfolio12";

// Lines the Home typing animation cycles through, in order.
export const heroRoles = ["BS Cyber Security Student", "Networking Enthusiast", "Web Development Learner"];

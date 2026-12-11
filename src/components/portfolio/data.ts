export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export type Stage = "Learning" | "Practicing" | "Building";

export const skillGroups: { title: string; skills: { name: string; stage: Stage }[] }[] = [
  { title: "Web", skills: [{ name: "HTML", stage: "Building" }, { name: "CSS", stage: "Building" }] },
  { title: "Programming", skills: [{ name: "Basic JavaScript", stage: "Learning" }] },
  {
    title: "Tools",
    skills: [
      { name: "GitHub", stage: "Practicing" },
      { name: "Netlify", stage: "Practicing" },
      { name: "AI-assisted development", stage: "Practicing" },
    ],
  },
];

export const interests = ["Cyber Security", "Networking", "Web Development"];

// Placeholder: replace with your real public link.
export const contactLink = "https://github.com/your-username";

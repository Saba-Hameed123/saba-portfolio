import { describe, expect, it } from "vitest";

import { skillGroups } from "@/components/portfolio/data";

// The user supplied these groups, skills and stages exactly and asked that
// nothing be added, removed or renamed.
describe("Skill groups", () => {
  it("lists the supplied groups with their subtitles", () => {
    expect(skillGroups.map((g) => [g.title, g.subtitle])).toEqual([
      ["Web Technologies", "Front-end basics"],
      ["Cyber Security", "Security fundamentals"],
      ["Tools & Workflow", "Everyday tools"],
    ]);
  });

  it("lists each supplied skill with its learning stage", () => {
    expect(skillGroups.map((g) => g.skills.map((s) => [s.name, s.stage]))).toEqual([
      [
        ["HTML", "Building Projects"],
        ["CSS", "Building Projects"],
        ["JavaScript", "Learning"],
      ],
      [["Cyber Security Fundamentals", "Learning"]],
      [
        ["GitHub", "Learning"],
        ["Netlify", "Learning"],
        ["AI-Assisted Development", "Exploring"],
      ],
    ]);
  });

  it("gives every group an icon component for its tile", () => {
    // Lucide icons are forwardRef objects; a plain component is a function.
    const isComponent = (c: unknown) =>
      typeof c === "function" ||
      (typeof c === "object" && c !== null && typeof (c as { render?: unknown }).render === "function");

    for (const g of skillGroups) {
      expect(isComponent(g.icon), g.title).toBe(true);
    }
  });
});

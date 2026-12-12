import { describe, expect, it } from "vitest";
import { projectRepoLink, socialLinks } from "@/components/portfolio/data";

describe("contact and project links", () => {
  it("offers exactly a GitHub and a LinkedIn link with the supplied URLs", () => {
    expect(socialLinks.map((s) => [s.label, s.href])).toEqual([
      ["GitHub", "https://github.com/Saba-Hameed123"],
      ["LinkedIn", "https://www.linkedin.com/in/saba-hameed-66499241a"],
    ]);
  });

  it("points the project card button at the portfolio repository", () => {
    expect(projectRepoLink).toBe("https://github.com/Saba-Hameed123/saba-portfolio12");
  });
});

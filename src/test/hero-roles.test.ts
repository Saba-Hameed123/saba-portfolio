import { describe, expect, it } from "vitest";
import { heroRoles } from "@/components/portfolio/data";

describe("hero typing roles", () => {
  it("cycles through exactly the three requested lines, in order", () => {
    expect(heroRoles).toEqual(["BS Cyber Security Student", "Networking Enthusiast", "Web Development Learner"]);
  });
});

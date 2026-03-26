import { describe, it, expect } from "vitest";
import { appNavItems } from "./app-nav-items";

describe("appNavItems", () => {
  it("includes Plans link", () => {
    expect(appNavItems).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ href: "/plans", label: "Planos" }),
      ]),
    );
  });

  it("includes Profile link", () => {
    expect(appNavItems).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ href: "/profile", label: "Perfil" }),
      ]),
    );
  });
});


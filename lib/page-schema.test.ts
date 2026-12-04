import { describe, expect, it } from "vitest";
import { basicPageJsonLd } from "./page-schema";

describe("basicPageJsonLd", () => {
  const graph = basicPageJsonLd({
    title: "Contact Dr. Jan Duffy",
    description: "Schedule a Henderson showing.",
    path: "/contact",
    type: "ContactPage",
  })["@graph"] as Array<Record<string, unknown>>;

  it("emits page, breadcrumb, and agent nodes", () => {
    expect(graph.map((node) => node["@type"])).toEqual([
      "ContactPage",
      "BreadcrumbList",
      "RealEstateAgent",
    ]);
  });

  it("links the page to its breadcrumb and author by @id", () => {
    const [page, breadcrumb, agent] = graph;
    expect(page.breadcrumb).toEqual({ "@id": breadcrumb["@id"] });
    expect(page.author).toEqual({ "@id": agent["@id"] });
  });

  it("does not publish a phone number", () => {
    expect(JSON.stringify(graph)).not.toMatch(/telephone/);
  });
});

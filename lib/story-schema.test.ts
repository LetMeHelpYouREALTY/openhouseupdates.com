import { describe, expect, it } from "vitest";
import {
  getNeighborhoodStory,
  getStoryFaqs,
  neighborhoodStories,
} from "./neighborhood-stories";
import { hendersonAreas } from "./site-config";
import {
  geoMetaTags,
  neighborhoodHubJsonLd,
  neighborhoodMetadata,
  neighborhoodStoryJsonLd,
} from "./story-schema";

type GraphNode = Record<string, unknown>;

function graphOf(doc: Record<string, unknown>): GraphNode[] {
  return doc["@graph"] as GraphNode[];
}

function collectRefs(value: unknown, refs: string[] = []): string[] {
  if (Array.isArray(value)) {
    value.forEach((v) => collectRefs(v, refs));
  } else if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record);
    if (keys.length === 1 && keys[0] === "@id") refs.push(record["@id"] as string);
    else Object.values(record).forEach((v) => collectRefs(v, refs));
  }
  return refs;
}

describe("neighborhood stories data", () => {
  it("has exactly one story per Henderson area", () => {
    expect(neighborhoodStories.map((s) => s.slug).sort()).toEqual(
      hendersonAreas.map((a) => a.slug).sort(),
    );
  });

  it("keeps every coordinate inside the Henderson, NV area", () => {
    for (const story of neighborhoodStories) {
      for (const { lat, lng } of [story.center, ...story.chapters.map((c) => c.coords)]) {
        expect(lat).toBeGreaterThan(35.9);
        expect(lat).toBeLessThan(36.1);
        expect(lng).toBeGreaterThan(-115.2);
        expect(lng).toBeLessThan(-114.9);
      }
    }
  });

  it("uses unique chapter ids and FAQ questions", () => {
    for (const story of neighborhoodStories) {
      const ids = story.chapters.map((c) => c.id);
      expect(new Set(ids).size).toBe(ids.length);
      const questions = getStoryFaqs(story).map((f) => f.question);
      expect(new Set(questions).size).toBe(questions.length);
    }
  });

  it("avoids fair-housing proxy phrases and phone numbers in copy", () => {
    const banned = [
      /safe/i,
      /family[- ]friendly/i,
      /good schools?/i,
      /best neighborhood/i,
      /exclusive/i,
      /desirable/i,
      /\b702\b/,
    ];
    for (const story of neighborhoodStories) {
      const copy = JSON.stringify([story, getStoryFaqs(story)]);
      for (const pattern of banned) {
        expect(copy).not.toMatch(pattern);
      }
    }
  });
});

describe("neighborhoodStoryJsonLd", () => {
  it.each(neighborhoodStories.map((s) => s.slug))("builds a valid graph for %s", (slug) => {
    const story = getNeighborhoodStory(slug);
    const doc = neighborhoodStoryJsonLd(story, `${story.name} open houses`);
    const graph = graphOf(doc);
    const types = graph.map((n) => n["@type"]);

    expect(doc["@context"]).toBe("https://schema.org");
    expect(types).toEqual(
      expect.arrayContaining([
        "WebPage",
        "RealEstateAgent",
        "Place",
        "ItemList",
        "BreadcrumbList",
        "FAQPage",
      ]),
    );

    const definedIds = new Set(graph.map((n) => n["@id"]).filter(Boolean));
    for (const ref of collectRefs(graph)) {
      const isExternal = ref.endsWith("/#website");
      expect(isExternal || definedIds.has(ref)).toBe(true);
    }
  });

  it("mirrors the visible FAQ in FAQPage markup", () => {
    const story = getNeighborhoodStory("anthem");
    const faq = graphOf(neighborhoodStoryJsonLd(story, "Anthem")).find(
      (n) => n["@type"] === "FAQPage",
    ) as { mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> };

    expect(faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])).toEqual(
      getStoryFaqs(story).map((f) => [f.question, f.answer]),
    );
  });

  it("emits geo coordinates on the Place and every landmark", () => {
    const story = getNeighborhoodStory("macdonald-ranch");
    const graph = graphOf(neighborhoodStoryJsonLd(story, "MacDonald Ranch"));
    const withGeo = graph.filter((n) => n.geo);
    expect(withGeo).toHaveLength(1 + story.chapters.length);
  });

  it("never publishes a telephone number", () => {
    for (const story of neighborhoodStories) {
      const json = JSON.stringify(neighborhoodStoryJsonLd(story, story.name));
      expect(json).not.toContain("telephone");
    }
  });
});

describe("neighborhoodHubJsonLd", () => {
  it("lists every neighborhood in the ItemList", () => {
    const list = graphOf(neighborhoodHubJsonLd()).find((n) => n["@type"] === "ItemList");
    expect(list?.numberOfItems).toBe(neighborhoodStories.length);
  });
});

describe("geo metadata", () => {
  it("formats geo.position and ICBM", () => {
    expect(geoMetaTags({ lat: 36.5, lng: -115.25 })).toEqual({
      "geo.region": "US-NV",
      "geo.placename": "Henderson",
      "geo.position": "36.5;-115.25",
      ICBM: "36.5, -115.25",
    });
  });

  it("adds geo tags and a canonical to neighborhood metadata", () => {
    const meta = neighborhoodMetadata("cadence", {
      title: "t",
      description: "d",
      keywords: [],
    });
    expect(meta.alternates?.canonical).toMatch(/\/neighborhoods\/cadence$/);
    expect(meta.other?.["geo.region"]).toBe("US-NV");
  });
});

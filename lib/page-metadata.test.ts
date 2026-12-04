import { describe, expect, it } from "vitest";
import { pageMetadata } from "./page-metadata";
import { websiteJsonLd } from "./json-ld";

describe("pageMetadata", () => {
  const meta = pageMetadata({
    title: "Test page",
    description: "A test description.",
    path: "/test",
  });

  it("sets a self-referencing canonical", () => {
    expect(meta.alternates?.canonical).toBe("https://www.openhouseupdates.com/test");
  });

  it("includes a 1200x630 social image and a large twitter card", () => {
    const images = meta.openGraph?.images as Array<{ url: string; width: number; height: number }>;
    expect(images[0]).toMatchObject({ width: 1200, height: 630 });
    expect(images[0].url).toMatch(/^https:\/\/.+\/og$/);
    expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
  });
});

describe("websiteJsonLd", () => {
  it("defines the #website node other pages reference", () => {
    expect(websiteJsonLd()["@id"]).toBe("https://www.openhouseupdates.com/#website");
  });
});

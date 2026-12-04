import type { Metadata } from "next";
import { realEstateAgentJsonLd } from "./json-ld";
import { pageMetadata } from "./page-metadata";
import {
  getNeighborhoodStory,
  getStoryFaqs,
  googleMapsPlaceUrl,
  neighborhoodStories,
  STORIES_LAST_UPDATED,
  type NeighborhoodStory,
  type StoryCoordinates,
} from "./neighborhood-stories";
import { getCanonicalUrl, getSiteUrl } from "./site-url";

type JsonObject = Record<string, unknown>;

export const SPEAKABLE_SELECTOR = "[data-speakable]";

export function storyPath(slug: NeighborhoodStory["slug"]): string {
  return `/neighborhoods/${slug}`;
}

function geoCoordinates({ lat, lng }: StoryCoordinates): JsonObject {
  return { "@type": "GeoCoordinates", latitude: lat, longitude: lng };
}

const hendersonCity: JsonObject = {
  "@type": "City",
  name: "Henderson",
  containedInPlace: { "@type": "State", name: "Nevada" },
};

function agentNode(): JsonObject {
  const { "@context": _context, ...agent } = realEstateAgentJsonLd();
  return agent;
}

function breadcrumbNode(
  items: ReadonlyArray<{ name: string; path: string }>,
): JsonObject {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function neighborhoodBreadcrumbs(
  story: NeighborhoodStory,
): ReadonlyArray<{ name: string; path: string }> {
  return [
    { name: "Home", path: "/" },
    { name: "Henderson neighborhoods", path: "/neighborhoods" },
    { name: story.name, path: storyPath(story.slug) },
  ];
}

/**
 * One @graph per neighborhood page: WebPage, Place with mapped landmarks,
 * ItemList, BreadcrumbList, FAQPage, and the agent as author.
 */
export function neighborhoodStoryJsonLd(
  story: NeighborhoodStory,
  pageTitle: string,
): JsonObject {
  const url = getCanonicalUrl(storyPath(story.slug));
  const placeId = `${url}#place`;
  const agent = agentNode();
  const faqs = getStoryFaqs(story);

  const landmarks = story.chapters.map((chapter) => ({
    "@type": chapter.placeType,
    "@id": `${url}#${chapter.id}`,
    name: chapter.title,
    description: chapter.content,
    geo: geoCoordinates(chapter.coords),
    hasMap: googleMapsPlaceUrl(chapter.coords),
    containedInPlace: { "@id": placeId },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: pageTitle,
        description: story.summary,
        inLanguage: "en-US",
        dateModified: STORIES_LAST_UPDATED,
        isPartOf: { "@id": `${getSiteUrl()}/#website` },
        about: { "@id": placeId },
        author: { "@id": agent["@id"] },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#landmarks` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [SPEAKABLE_SELECTOR],
        },
      },
      agent,
      {
        "@type": "Place",
        "@id": placeId,
        name: `${story.name}, Henderson, NV`,
        description: story.summary,
        geo: geoCoordinates(story.center),
        hasMap: googleMapsPlaceUrl(story.center),
        containedInPlace: hendersonCity,
        containsPlace: landmarks.map((l) => ({ "@id": l["@id"] })),
      },
      ...landmarks,
      {
        "@type": "ItemList",
        "@id": `${url}#landmarks`,
        name: `${story.name} landmarks for open house tours`,
        numberOfItems: landmarks.length,
        itemListElement: landmarks.map((l, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": l["@id"] },
        })),
      },
      {
        ...breadcrumbNode(neighborhoodBreadcrumbs(story)),
        "@id": `${url}#breadcrumb`,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

export function neighborhoodHubJsonLd(): JsonObject {
  const url = getCanonicalUrl("/neighborhoods");
  const agent = agentNode();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Henderson NV Neighborhood Guides for Open House Tours",
        description:
          "Mapped neighborhood guides for Green Valley, Anthem, Inspirada, Cadence, and MacDonald Ranch in Henderson, Nevada.",
        inLanguage: "en-US",
        dateModified: STORIES_LAST_UPDATED,
        isPartOf: { "@id": `${getSiteUrl()}/#website` },
        author: { "@id": agent["@id"] },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#neighborhoods` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [SPEAKABLE_SELECTOR],
        },
      },
      agent,
      {
        "@type": "ItemList",
        "@id": `${url}#neighborhoods`,
        name: "Henderson neighborhoods",
        numberOfItems: neighborhoodStories.length,
        itemListElement: neighborhoodStories.map((story, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Place",
            "@id": `${getCanonicalUrl(storyPath(story.slug))}#place`,
            name: `${story.name}, Henderson, NV`,
            url: getCanonicalUrl(storyPath(story.slug)),
            geo: geoCoordinates(story.center),
            containedInPlace: hendersonCity,
          },
        })),
      },
      {
        ...breadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Henderson neighborhoods", path: "/neighborhoods" },
        ]),
        "@id": `${url}#breadcrumb`,
      },
    ],
  };
}

/** Meta tags for geo-targeting; Google ignores them but Bing and others read them. */
export function geoMetaTags(center: StoryCoordinates): Record<string, string> {
  return {
    "geo.region": "US-NV",
    "geo.placename": "Henderson",
    "geo.position": `${center.lat};${center.lng}`,
    ICBM: `${center.lat}, ${center.lng}`,
  };
}

export function neighborhoodMetadata(
  slug: NeighborhoodStory["slug"],
  input: { title: string; description: string; keywords: string[] },
): Metadata {
  return pageMetadata({
    ...input,
    path: storyPath(slug),
    other: geoMetaTags(getNeighborhoodStory(slug).center),
  });
}

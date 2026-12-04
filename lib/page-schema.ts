import { realEstateAgentJsonLd } from "./json-ld";
import { getCanonicalUrl, getSiteUrl } from "./site-url";

type JsonObject = Record<string, unknown>;

export type BasicPageSchemaInput = {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage";
};

/**
 * Minimal @graph for inner pages: the page itself, its breadcrumb trail, and
 * the agent as author. Mirrors the shape used by the neighborhood pages.
 */
export function basicPageJsonLd({
  title,
  description,
  path,
  type = "WebPage",
}: BasicPageSchemaInput): JsonObject {
  const url = getCanonicalUrl(path);
  const { "@context": _context, ...agent } = realEstateAgentJsonLd();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-US",
        isPartOf: { "@id": `${getSiteUrl()}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        author: { "@id": agent["@id"] },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: getSiteUrl() },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
      agent,
    ],
  };
}

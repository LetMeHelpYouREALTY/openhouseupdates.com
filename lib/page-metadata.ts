import type { Metadata } from "next";
import { getCanonicalUrl } from "./site-url";
import { SOCIAL_IMAGE_ALT, socialImageUrl } from "./social-image";
import { siteConfig } from "./site-config";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Extra <meta name> tags, e.g. geo.* for location pages. */
  other?: Record<string, string>;
};

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
  other,
}: PageMetaInput): Metadata {
  const canonical = getCanonicalUrl(path);
  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      images: [
        { url: socialImageUrl(), width: 1200, height: 630, alt: SOCIAL_IMAGE_ALT },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImageUrl()],
    },
    ...(other ? { other } : {}),
  };
}

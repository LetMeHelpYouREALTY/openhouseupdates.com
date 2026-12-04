import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { hendersonCenter, neighborhoodStories } from "@/lib/neighborhood-stories";
import { pageMetadata } from "@/lib/page-metadata";
import { geoMetaTags, neighborhoodHubJsonLd, storyPath } from "@/lib/story-schema";

export const metadata = pageMetadata({
  title: "Henderson NV Neighborhood Guides for Open House Tours",
  description:
    "Mapped guides to Green Valley, Anthem, Inspirada, Cadence, and MacDonald Ranch in Henderson, NV. Landmarks, tour tips, and live open house listings.",
  path: "/neighborhoods",
  keywords: [
    "Henderson NV neighborhoods",
    "Henderson open house neighborhoods",
    "Henderson master-planned communities",
  ],
  other: geoMetaTags(hendersonCenter),
});

export default function NeighborhoodsHubPage() {
  return (
    <PageShell extraJsonLd={neighborhoodHubJsonLd()} includeGlobalSchema={false}>
      <div className="container mx-auto px-4 pb-16 max-w-4xl">
        <p className="text-blue-600 font-semibold text-sm mb-2">Henderson open houses</p>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Henderson NV neighborhood guides for open house tours
        </h1>
        <p data-speakable className="text-lg text-slate-600 mb-8">
          Five Henderson, Nevada areas covered here: Green Valley, Anthem, Inspirada, Cadence, and
          MacDonald Ranch. Each guide maps the landmarks that help you plan a weekend open house
          route and links to live listings.
        </p>

        <ul className="grid gap-4 md:grid-cols-2">
          {neighborhoodStories.map((story) => (
            <li key={story.slug} className="rounded-lg border border-slate-200 p-4">
              <h2 className="text-xl font-semibold text-slate-900">
                <Link href={storyPath(story.slug)} className="text-blue-600 hover:underline">
                  {story.name} open houses in Henderson, NV
                </Link>
              </h2>
              <p className="text-slate-700 mt-2">{story.summary}</p>
              <p className="text-sm text-slate-500 mt-2">
                Mapped stops: {story.chapters.map((c) => c.title).join(", ")}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}

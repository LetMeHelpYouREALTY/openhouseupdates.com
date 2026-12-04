import { Story3DViewer } from "./Story3DViewer";
import {
  googleMapsPlaceUrl,
  STORIES_LAST_UPDATED,
  type NeighborhoodStory,
} from "@/lib/neighborhood-stories";
import { agentInfo } from "@/lib/site-config";

type NeighborhoodGuideProps = {
  story: NeighborhoodStory;
};

const updatedLabel = new Date(`${STORIES_LAST_UPDATED}T12:00:00Z`).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function NeighborhoodGuide({ story }: NeighborhoodGuideProps) {
  return (
    <section aria-labelledby="neighborhood-guide-heading" className="mb-10">
      <h2 id="neighborhood-guide-heading" className="text-2xl font-bold text-slate-900 mb-3">
        {story.name} guide: key places for open house tours
      </h2>
      <p data-speakable className="text-slate-700 mb-2">
        {story.summary}
      </p>
      <p className="text-sm text-slate-500 mb-6">
        Written by {agentInfo.name}, {agentInfo.title} (Nevada license {agentInfo.license}). Last
        updated <time dateTime={STORIES_LAST_UPDATED}>{updatedLabel}</time>.
      </p>

      <ol className="space-y-4 mb-6">
        {story.chapters.map((chapter, index) => (
          <li key={chapter.id}>
            <article
              id={chapter.id}
              className="rounded-lg border border-slate-200 p-4"
              aria-labelledby={`${chapter.id}-title`}
            >
              <h3 id={`${chapter.id}-title`} className="text-lg font-semibold text-slate-900">
                {index + 1}. {chapter.title}
              </h3>
              <p className="text-slate-700 mt-1">{chapter.content}</p>
              <p className="text-sm mt-2">
                <a
                  href={googleMapsPlaceUrl(chapter.coords)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  View {chapter.title} on Google Maps
                </a>
                <span className="text-slate-500">
                  {" "}
                  ({chapter.coords.lat.toFixed(4)}, {chapter.coords.lng.toFixed(4)})
                </span>
              </p>
            </article>
          </li>
        ))}
      </ol>

      <Story3DViewer name={story.name} center={story.center} chapters={story.chapters} />
    </section>
  );
}

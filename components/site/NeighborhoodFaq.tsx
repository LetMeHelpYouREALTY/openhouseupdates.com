import { getStoryFaqs, type NeighborhoodStory } from "@/lib/neighborhood-stories";

type NeighborhoodFaqProps = {
  story: NeighborhoodStory;
};

export function NeighborhoodFaq({ story }: NeighborhoodFaqProps) {
  return (
    <section aria-labelledby="neighborhood-faq-heading" className="mb-10">
      <h2 id="neighborhood-faq-heading" className="text-2xl font-bold text-slate-900 mb-4">
        {story.name} open house questions
      </h2>
      <dl className="space-y-4">
        {getStoryFaqs(story).map((faq) => (
          <div key={faq.question}>
            <dt className="font-semibold text-slate-900">{faq.question}</dt>
            <dd className="text-slate-700 mt-1">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

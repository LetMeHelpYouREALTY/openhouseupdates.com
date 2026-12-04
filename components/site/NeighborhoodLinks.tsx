import Link from "next/link";
import { hendersonAreas } from "@/lib/site-config";

export function NeighborhoodLinks() {
  return (
    <nav aria-labelledby="neighborhood-links-heading" className="mt-10">
      <h2 id="neighborhood-links-heading" className="text-2xl font-bold text-slate-900 mb-3">
        Plan tours by Henderson neighborhood
      </h2>
      <p className="text-slate-600 mb-4">
        Each guide maps key places in the area and lists this weekend&apos;s open houses.{" "}
        <Link href="/neighborhoods" className="text-blue-600 hover:underline">
          See all Henderson neighborhood guides
        </Link>
        .
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {hendersonAreas.map((area) => (
          <li key={area.slug}>
            <Link
              href={`/neighborhoods/${area.slug}`}
              className="text-blue-600 hover:underline"
            >
              {area.name} open houses this weekend
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

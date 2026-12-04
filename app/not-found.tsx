import Link from "next/link";
import { PageShell } from "@/components/site/PageShell";
import { NeighborhoodLinks } from "@/components/site/NeighborhoodLinks";

export default function NotFound() {
  return (
    <PageShell includeGlobalSchema={false}>
      <div className="container mx-auto px-4 pb-16 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Page not found</h1>
        <p className="text-lg text-slate-600 mb-4">
          That page does not exist. Try this weekend&apos;s{" "}
          <Link
            href="/henderson-open-houses-this-weekend"
            className="text-blue-600 hover:underline"
          >
            Henderson open houses
          </Link>{" "}
          or{" "}
          <Link href="/listings" className="text-blue-600 hover:underline">
            search Henderson homes for sale
          </Link>
          .
        </p>
        <NeighborhoodLinks />
      </div>
    </PageShell>
  );
}

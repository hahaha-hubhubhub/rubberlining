import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/seo";
import { getCases } from "@/lib/cases";

export const metadata: Metadata = buildMetadata({
  title: "Application Cases",
  description:
    "Customer application cases for rubber lining in FGD, mining, desalination and chemical industries.",
  path: "/cases",
});

export default function CasesPage() {
  const cases = getCases();

  return (
    <>
      <section className="bg-primary py-16 text-white md:py-20">
        <div className="container-site">
          <h1 className="text-3xl font-bold md:text-4xl">Application Cases</h1>
          <p className="mt-4 max-w-2xl text-slate-200">
            Real-world rubber lining projects across diverse industrial
            applications.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-site grid gap-8 sm:grid-cols-2">
          {cases.map((item) => (
            <Link
              key={item.slug}
              href={`/cases/${item.slug}`}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <Badge className="mb-3">{item.industry}</Badge>
                <h2 className="text-xl font-semibold capitalize text-primary">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Published {item.publishedAt.split(" ")[0]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

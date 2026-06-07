import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ContactCTA } from "@/components/contact/FloatingActions";
import { getCaseBySlug, getCaseSlugs } from "@/lib/cases";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return getCaseSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const item = getCaseBySlug(params.slug);
  if (!item) return {};
  return buildMetadata({
    title: item.title,
    description: `${item.industry} application case — ${item.title}`,
    path: `/cases/${item.slug}`,
  });
}

export default function CaseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const item = getCaseBySlug(params.slug);
  if (!item) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Cases", path: "/cases" },
              { name: item.title, path: `/cases/${item.slug}` },
            ])
          ),
        }}
      />

      <section className="bg-primary py-12 text-white md:py-16">
        <div className="container-site">
          <nav className="mb-4 text-sm text-slate-300">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            {" / "}
            <Link href="/cases" className="hover:text-white">
              Cases
            </Link>
            {" / "}
            <span className="text-white">{item.title}</span>
          </nav>
          <Badge className="mb-3 bg-accent text-primary">{item.industry}</Badge>
          <h1 className="text-3xl font-bold capitalize md:text-4xl">
            {item.title}
          </h1>
          <p className="mt-2 text-slate-300">
            Published {item.publishedAt.split(" ")[0]}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-site max-w-4xl">
          <div className="grid gap-6 sm:grid-cols-2">
            {item.images.map((src) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface"
              >
                <Image
                  src={src}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <h2 className="text-xl font-bold text-primary">
              Interested in a similar solution?
            </h2>
            <ContactCTA className="mt-6 justify-center" />
          </div>
        </div>
      </section>
    </>
  );
}

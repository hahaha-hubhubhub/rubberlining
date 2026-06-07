import Link from "next/link";
import Image from "next/image";
import type { CaseStudy } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CaseGrid({
  cases,
  showViewAll = false,
}: {
  cases: CaseStudy[];
  showViewAll?: boolean;
}) {
  return (
    <section
      className="relative bg-primary py-16 md:py-20"
      style={{
        backgroundImage: "url(/images/brand/b5.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-primary/85" />
      <div className="container-site relative">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Application Cases
            </h2>
            <p className="mt-2 text-slate-300">
              Proven solutions across chemical, mining, power and desalination
            </p>
          </div>
          {showViewAll && (
            <Button asChild variant="accent">
              <Link href="/cases">View All Cases</Link>
            </Button>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((item) => (
            <Link
              key={item.slug}
              href={`/cases/${item.slug}`}
              className="group overflow-hidden rounded-xl bg-white shadow-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width:768px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <Badge className="mb-2">{item.industry}</Badge>
                <h3 className="font-semibold capitalize text-primary">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function AboutTeaser() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-card">
            <Image
              src={site.about.image}
              alt="About Cangzhou Haohe Pipeline"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary md:text-4xl">
              About Us
            </h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              {site.about.summary}
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              {site.about.body[0]}
            </p>
            <Button asChild variant="cta" className="mt-8">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTABand() {
  return (
    <section className="bg-accent py-12 md:py-16">
      <div className="container-site text-center">
        <h2 className="text-2xl font-bold text-primary md:text-3xl">
          Need a rubber lining solution?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-primary/80">
          Contact our team today for product information, technical support and
          project quotations.
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild variant="default" size="lg">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { ContactCTA } from "@/components/contact/FloatingActions";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about Cangzhou Haohe Pipeline Co., Ltd. — rubber lining expertise, applications and product range.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary py-16 text-white md:py-20">
        <div className="container-site">
          <h1 className="text-3xl font-bold md:text-4xl">About Us</h1>
          <p className="mt-4 max-w-3xl text-slate-200">{site.about.summary}</p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-card">
            <Image
              src={site.about.image}
              alt="Company facility"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>
          <div className="prose-site">
            {site.about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-site">
          <h2 className="mb-8 text-2xl font-bold text-primary">
            Industries & Applications
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.about.applications.map((app) => (
              <div
                key={app}
                className="rounded-lg border border-slate-200 bg-white px-5 py-4 font-medium text-primary"
              >
                {app}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site text-center">
          <h2 className="text-2xl font-bold text-primary">
            Ready to discuss your project?
          </h2>
          <ContactCTA className="mt-8 justify-center" />
        </div>
      </section>
    </>
  );
}

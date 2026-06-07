import Image from "next/image";
import { site } from "@/lib/site";
import { Card, CardContent } from "@/components/ui/card";

export function ValueProps() {
  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="container-site">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Why Choose Us
          </h2>
          <p className="mt-3 text-muted">
            Quality rubber lining solutions backed by experience and service
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.valueProps.map((item) => (
            <Card key={item.title} className="text-center">
              <CardContent className="flex flex-col items-center p-6 pt-8">
                <Image
                  src={item.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="mb-4"
                />
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

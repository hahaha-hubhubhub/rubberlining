"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);

  return (
    <section className="relative bg-primary">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {site.hero.slides.map((slide) => (
            <div key={slide.image} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative aspect-[4/3] w-full md:aspect-[16/9]">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  className="object-cover"
                  priority
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-primary/60" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 flex items-center">
        <div className="container-site">
          <div className="max-w-2xl text-white">
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">
              {site.hero.title}
            </h1>
            <p className="mt-4 text-base text-slate-200 md:text-lg">
              {site.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="cta" size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                <Link href="/products">View Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

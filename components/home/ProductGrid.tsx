import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ProductGrid({
  products,
  limit,
  showViewAll = false,
}: {
  products: Product[];
  limit?: number;
  showViewAll?: boolean;
}) {
  const items = limit ? products.slice(0, limit) : products;

  return (
    <section className="py-16 md:py-20">
      <div className="container-site">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold text-primary md:text-4xl">
              Products
            </h2>
            <p className="mt-2 text-muted">
              Rubber-lined pipelines, fittings, valves and composite pipes
            </p>
          </div>
          {showViewAll && (
            <Button asChild variant="outline">
              <Link href="/products">View All Products</Link>
            </Button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-4 lg:grid-cols-4">
          {items.map((product) => (
            <Card
              key={product.slug}
              className="group flex flex-col overflow-hidden transition-shadow hover:shadow-lg"
            >
              <Link
                href={`/products/${product.slug}`}
                className="flex flex-1 flex-col"
              >
                <div className="relative h-28 shrink-0 overflow-hidden bg-white sm:h-32 md:h-36">
                  <Image
                    src={product.listThumbnail || product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-105 sm:p-2"
                    sizes="(max-width:640px) 33vw, (max-width:1024px) 25vw, 20vw"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col p-2.5 sm:p-3">
                  <h3 className="line-clamp-2 min-h-[2.5rem] text-xs font-semibold capitalize leading-snug text-primary sm:min-h-[2.75rem] sm:text-sm">
                    {product.title}
                  </h3>
                  <span className="mt-auto pt-2 text-xs font-medium text-cta sm:text-sm">
                    View →
                  </span>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

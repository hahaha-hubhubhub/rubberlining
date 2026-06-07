import type { Metadata } from "next";
import { ProductGrid } from "@/components/home/ProductGrid";
import { buildMetadata } from "@/lib/seo";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Browse rubber-lined pipelines, elbows, fittings, valves and composite pipes.",
  path: "/products",
});

export default function ProductsPage() {
  const products = getProducts();

  return (
    <>
      <section className="bg-primary py-16 text-white md:py-20">
        <div className="container-site">
          <h1 className="text-3xl font-bold md:text-4xl">Products</h1>
          <p className="mt-4 max-w-2xl text-slate-200">
            Rubber-lined anti-corrosion products for chemical, mining, power and
            water treatment industries.
          </p>
        </div>
      </section>
      <ProductGrid products={products} />
    </>
  );
}

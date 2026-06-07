import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ContactCTA } from "@/components/contact/FloatingActions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getProductBySlug,
  getProductSlugs,
  getProducts,
} from "@/lib/products";
import {
  buildMetadata,
  breadcrumbJsonLd,
  productJsonLd,
} from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return buildMetadata({
    title: product.title,
    description: product.description,
    path: `/products/${product.slug}`,
  });
}

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const all = getProducts();
  const index = all.findIndex((p) => p.slug === product.slug);
  const prev = index > 0 ? all[index - 1] : null;
  const next = index < all.length - 1 ? all[index + 1] : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: product.title, path: `/products/${product.slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd(product)),
        }}
      />

      <section className="bg-primary py-12 text-white md:py-16">
        <div className="container-site">
          <nav className="mb-4 text-sm text-slate-300">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            {" / "}
            <Link href="/products" className="hover:text-white">
              Products
            </Link>
            {" / "}
            <span className="text-white">{product.title}</span>
          </nav>
          <h1 className="text-3xl font-bold capitalize md:text-4xl">
            {product.title}
          </h1>
          <p className="mt-2 text-slate-300">{product.category}</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container-site grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ProductGallery images={product.images} title={product.title} />
            <div
              className="prose-site mt-8"
              dangerouslySetInnerHTML={{ __html: product.contentHtml }}
            />
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Contact About This Product</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-muted">
                  Get specifications, pricing and delivery information from{" "}
                  {site.name}.
                </p>
                <ContactCTA productName={product.title} className="flex-col" />
              </CardContent>
            </Card>
          </div>
        </div>

        {(prev || next) && (
          <div className="container-site mt-12 flex flex-col justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
            {prev ? (
              <Link
                href={`/products/${prev.slug}`}
                className="text-sm font-medium text-primary hover:text-cta"
              >
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/products/${next.slug}`}
                className="text-sm font-medium text-primary hover:text-cta sm:text-right"
              >
                {next.title} →
              </Link>
            )}
          </div>
        )}
      </section>
    </>
  );
}

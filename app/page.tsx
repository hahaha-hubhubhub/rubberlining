import { Hero } from "@/components/home/Hero";
import { ValueProps } from "@/components/home/ValueProps";
import { ProductGrid } from "@/components/home/ProductGrid";
import { CaseGrid } from "@/components/home/CaseGrid";
import { AboutTeaser, CTABand } from "@/components/home/AboutTeaser";
import { getCases } from "@/lib/cases";
import { getProducts } from "@/lib/products";

export default function HomePage() {
  const products = getProducts();
  const cases = getCases();

  return (
    <>
      <Hero />
      <ProductGrid products={products} showViewAll />
      <ValueProps />
      <AboutTeaser />
      <CaseGrid cases={cases} showViewAll />
      <CTABand />
    </>
  );
}

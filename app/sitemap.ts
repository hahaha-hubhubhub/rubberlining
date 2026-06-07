import type { MetadataRoute } from "next";
import { getCaseSlugs } from "@/lib/cases";
import { getProductSlugs } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/about", "/products", "/cases", "/contact"];
  const productPages = getProductSlugs().map((slug) => `/products/${slug}`);
  const casePages = getCaseSlugs().map((slug) => `/cases/${slug}`);

  return [...staticPages, ...productPages, ...casePages].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}

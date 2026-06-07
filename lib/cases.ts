import casesData from "@/content/cases.json";
import type { CaseStudy } from "./types";

const cases = casesData as CaseStudy[];

export function getCases(): CaseStudy[] {
  return cases;
}

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug);
}

export function getCaseSlugs(): string[] {
  return cases.map((c) => c.slug);
}

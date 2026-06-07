import siteData from "@/content/site.json";
import type { SiteData } from "./types";

export const site = siteData as SiteData;

export const contact = site.contact;

export const navItems = site.navigation;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rubberlining.cn";

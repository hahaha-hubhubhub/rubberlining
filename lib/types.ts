export interface SiteContact {
  phone: string;
  tel: string;
  email: string;
  address: string;
  whatsapp: string;
  qq?: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ValueProp {
  icon: string;
  title: string;
  description: string;
}

export interface SiteData {
  name: string;
  title: string;
  description: string;
  contact: SiteContact;
  navigation: NavItem[];
  hero: {
    slides: { image: string; alt: string }[];
    title: string;
    subtitle: string;
  };
  valueProps: ValueProp[];
  about: {
    image: string;
    summary: string;
    body: string[];
    applications: string[];
  };
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  listThumbnail: string;
  thumbnail: string;
  images: string[];
  listedDate: string;
  contentHtml: string;
  meta: Record<string, string>;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  industry: string;
  summary: string;
  thumbnail: string;
  images: string[];
  publishedAt: string;
  contentHtml: string;
}

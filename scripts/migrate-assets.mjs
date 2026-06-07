#!/usr/bin/env node
/**
 * Copy images from rubberlining_mirror and normalize content JSON.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const MIRROR = path.join(ROOT, "..", "rubberlining_mirror");
const PUBLIC = path.join(ROOT, "public");
const CONTENT = path.join(ROOT, "content");
const SITE_JSON = path.join(CONTENT, "site.json");

function mirrorAvailable() {
  return fs.existsSync(path.join(MIRROR, "data", "site.json"));
}

function contentReady() {
  return (
    fs.existsSync(SITE_JSON) &&
    fs.existsSync(path.join(CONTENT, "products.json")) &&
    fs.existsSync(path.join(CONTENT, "cases.json"))
  );
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    console.warn(`Skip missing: ${src}`);
    return;
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function toPublicPath(mirrorPath) {
  if (!mirrorPath) return "";
  if (mirrorPath.startsWith("/static/upload/")) {
    return mirrorPath.replace("/static/upload/", "/images/upload/");
  }
  if (mirrorPath.startsWith("/skin/cn/images/")) {
    return mirrorPath.replace("/skin/cn/images/", "/images/brand/");
  }
  if (mirrorPath.startsWith("/uploads/")) {
    return mirrorPath.replace("/uploads/", "/images/legacy/");
  }
  return mirrorPath;
}

const CASE_IMAGE_MAP = {
  "21": "/images/upload/image/20250411/1744365639491654.jpg",
  "20": "/images/upload/image/20250420/1745153711527030.jpg",
  "19": "/images/upload/image/20250420/1745153731147841.jpg",
  "18": "/images/upload/image/20250420/1745153748632744.jpg",
};

const CASE_INDUSTRY = {
  "21": "Chemical",
  "20": "Desalination",
  "19": "Mining",
  "18": "Power & FGD",
};

const PRODUCT_SLUG_OVERRIDES = {
  "24": "rubber-lined-elbow-90deg",
};

// Copy assets
console.log("Copying images...");
if (!mirrorAvailable()) {
  if (contentReady()) {
    console.log("Mirror not found — using committed content/ and public/images/");
    process.exit(0);
  }
  console.error(
    "ERROR: rubberlining_mirror not found and content/ is missing. Run locally first."
  );
  process.exit(1);
}
copyDir(
  path.join(MIRROR, "static", "upload"),
  path.join(PUBLIC, "images", "upload")
);
copyDir(
  path.join(MIRROR, "skin", "cn", "images"),
  path.join(PUBLIC, "images", "brand")
);

fs.mkdirSync(CONTENT, { recursive: true });

const site = JSON.parse(
  fs.readFileSync(path.join(MIRROR, "data", "site.json"), "utf8")
);
site.navigation = [
  { label: "HOME", path: "/" },
  { label: "ABOUT", path: "/about" },
  { label: "PRODUCTS", path: "/products" },
  { label: "CASES", path: "/cases" },
  { label: "CONTACT", path: "/contact" },
];
site.hero = {
  slides: [
    {
      image: "/images/upload/image/20250324/1742823513719460.jpg",
      alt: "Rubber lined pipeline installation",
    },
    {
      image: "/images/upload/image/20250324/1742822339383576.jpg",
      alt: "Industrial rubber lining solutions",
    },
  ],
  title: "Rubber Lining & Anti-Corrosion Solutions",
  subtitle:
    "Cangzhou Haohe Pipeline Co., Ltd. — quality rubber-lined pipelines, fittings and projects for global industries.",
};
site.valueProps = [
  {
    icon: "/images/brand/b1.png",
    title: "Performance-Price Ratio",
    description:
      "We are committed to finding the golden balance between quality and price for you.",
  },
  {
    icon: "/images/brand/b2.png",
    title: "Process Technology",
    description:
      "The integration of technology and innovation is a manifestation of quality and responsibility.",
  },
  {
    icon: "/images/brand/b3.png",
    title: "Packing for Shipment",
    description:
      "Sturdy packaging of goods prevents damage during transportation.",
  },
  {
    icon: "/images/brand/b4.png",
    title: "Post-Sales Service",
    description:
      "We provide high-quality and comprehensive after-sales service to ensure customer satisfaction.",
  },
];
site.about = {
  image: "/images/brand/about.jpg",
  summary:
    "Cangzhou Haohe Pipeline Co., Ltd. has always adhered to strict technology, precise formula, standardized operation and sound quality assurance system, and managed a series of rubber-lined anti-corrosion products and anti-corrosion projects with high quality.",
  body: [
    "The company's products are widely used in chemical industry, water treatment, environmental protection, light industry, thermoelectric, medical treatment, electronics, textile, petroleum, mining and other industries.",
    "Anti-corrosion of rubber linings of steel pipelines and storage tanks: natural hard rubber, soft rubber, butyl rubber, chloroprene rubber, food-grade rubber, EPDM, nitrile rubber and more.",
    "Steel lined polyurethane pipeline.",
    "Plastic lining (PO/PE/PP/F4/F46) for steel structure equipment, pipes, tees and elbows.",
    "Spray polyurea elastomer and spray aluminum for corrosion protection.",
  ],
  applications: [
    "Chemical industry",
    "Water treatment",
    "Environmental protection",
    "Mining",
    "Power generation",
    "Petroleum",
  ],
};

fs.writeFileSync(
  path.join(CONTENT, "site.json"),
  JSON.stringify(site, null, 2)
);

const productsRaw = JSON.parse(
  fs.readFileSync(path.join(MIRROR, "data", "products.json"), "utf8")
);
const slugUsed = new Set();
const products = productsRaw.map((p) => {
  let slug =
    PRODUCT_SLUG_OVERRIDES[p.id] || slugify(p.title);
  if (slugUsed.has(slug)) slug = `${slug}-${p.id}`;
  slugUsed.add(slug);

  const mapImage = (img) => toPublicPath(img);
  return {
    id: p.id,
    slug,
    title: p.title,
    category: p.category,
    description: p.description || p.title,
    listThumbnail: mapImage(p.listThumbnail || p.thumbnail),
    thumbnail: mapImage(p.thumbnail),
    images: (p.images || []).map(mapImage),
    listedDate: p.listedDate,
    contentHtml: p.contentHtml || "",
    meta: p.meta || {},
  };
});
fs.writeFileSync(
  path.join(CONTENT, "products.json"),
  JSON.stringify(products, null, 2)
);

const casesRaw = JSON.parse(
  fs.readFileSync(path.join(MIRROR, "data", "cases.json"), "utf8")
);
const cases = casesRaw.map((c) => {
  const slug = slugify(c.title);
  const thumb = CASE_IMAGE_MAP[c.id] || toPublicPath(c.thumbnail);
  return {
    id: c.id,
    slug,
    title: c.title,
    industry: CASE_INDUSTRY[c.id] || "Industrial",
    summary: c.title,
    thumbnail: thumb,
    images: [thumb],
    publishedAt: c.publishedAt,
    contentHtml: c.contentHtml || "",
  };
});
fs.writeFileSync(
  path.join(CONTENT, "cases.json"),
  JSON.stringify(cases, null, 2)
);

console.log("Done.");
console.log(`  Products: ${products.length}`);
console.log(`  Cases: ${cases.length}`);
console.log(`  Content: ${CONTENT}`);

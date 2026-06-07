import Link from "next/link";
import { contactLinks } from "@/lib/contact";
import { getProducts } from "@/lib/products";
import { navItems, site } from "@/lib/site";

export function Footer() {
  const products = getProducts().slice(0, 4);

  return (
    <footer className="bg-primary text-white">
      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="mb-4 text-lg font-bold">{site.name}</h3>
          <p className="text-sm leading-relaxed text-slate-300">
            {site.description}
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-accent">Quick Links</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link href={item.path} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-accent">Products</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}`}
                  className="hover:text-white"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-accent">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>
              <a href={contactLinks.tel} className="hover:text-white">
                Tel: {site.contact.tel}
              </a>
            </li>
            <li>
              <a href={contactLinks.mailto} className="hover:text-white">
                {site.contact.email}
              </a>
            </li>
            <li>WhatsApp: {site.contact.whatsapp}</li>
            <li>{site.contact.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}

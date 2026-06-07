import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactCTA } from "@/components/contact/FloatingActions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { contactLinks } from "@/lib/contact";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact Cangzhou Haohe Pipeline for rubber lining products, quotes and technical support.",
  path: "/contact",
});

const channels = [
  {
    icon: Phone,
    label: "Phone",
    value: site.contact.tel,
    href: contactLinks.tel,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.contact.whatsapp,
    href: contactLinks.whatsapp,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: site.contact.email,
    href: contactLinks.mailto,
  },
  {
    icon: MapPin,
    label: "Address",
    value: site.contact.address,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary py-16 text-white md:py-20">
        <div className="container-site">
          <h1 className="text-3xl font-bold md:text-4xl">Contact Us</h1>
          <p className="mt-4 max-w-2xl text-slate-200">
            Reach our team by phone, WhatsApp or email for product inquiries and
            project support.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map(({ icon: Icon, label, value, href, external }) => (
              <Card key={label}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Icon className="h-5 w-5 text-accent" />
                    {label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {href ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="break-all text-sm font-medium text-primary hover:text-cta"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-muted">{value}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Contact</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-6 text-sm text-muted">
                We respond to email and WhatsApp inquiries during business hours.
                For urgent requests, please call us directly.
              </p>
              <ContactCTA className="flex-col items-stretch" />
              {site.contact.qq && (
                <p className="mt-6 text-sm text-muted">QQ: {site.contact.qq}</p>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}

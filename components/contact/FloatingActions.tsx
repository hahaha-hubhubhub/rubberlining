"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { contactLinks } from "@/lib/contact";

export function FloatingActions() {
  const items = [
    {
      href: contactLinks.whatsapp,
      label: "WhatsApp",
      icon: MessageCircle,
      external: true,
    },
    {
      href: contactLinks.mailto,
      label: "Email",
      icon: Mail,
      external: false,
    },
    {
      href: contactLinks.tel,
      label: "Call",
      icon: Phone,
      external: false,
    },
  ];

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 md:bottom-6 md:right-6">
      {items.map(({ href, label, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 hover:bg-cta md:h-14 md:w-14"
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}

export function ContactCTA({
  productName,
  className = "",
}: {
  productName?: string;
  className?: string;
}) {
  const mailto = productName
    ? `mailto:${contactLinks.email}?subject=${encodeURIComponent(`Inquiry: ${productName}`)}`
    : contactLinks.mailto;

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={contactLinks.tel}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
      >
        <Phone className="h-4 w-4" />
        Call Us
      </a>
      <a
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp
      </a>
      <a
        href={mailto}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-cta px-5 py-2.5 text-sm font-semibold text-white hover:bg-cta/90"
      >
        <Mail className="h-4 w-4" />
        Email Us
      </a>
    </div>
  );
}

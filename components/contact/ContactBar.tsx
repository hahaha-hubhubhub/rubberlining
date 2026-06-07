import { Mail, Phone } from "lucide-react";
import { contactLinks } from "@/lib/contact";

export function ContactBar() {
  return (
    <div className="hidden border-b border-slate-200 bg-white md:block">
      <div className="container-site flex h-10 items-center justify-between text-sm text-slate-600">
        <div className="flex items-center gap-6">
          <a
            href={contactLinks.tel}
            className="flex items-center gap-2 transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-accent" />
            {contactLinks.phone}
          </a>
          <a
            href={contactLinks.mailto}
            className="flex items-center gap-2 transition-colors hover:text-primary"
          >
            <Mail className="h-4 w-4 text-accent" />
            {contactLinks.email}
          </a>
        </div>
        <a
          href={contactLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary hover:text-cta"
        >
          WhatsApp: {contactLinks.phone}
        </a>
      </div>
    </div>
  );
}

export function MobileContactBar() {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2 md:hidden">
      <a
        href={contactLinks.tel}
        className="flex min-h-[44px] items-center gap-2 text-sm font-medium text-primary"
      >
        <Phone className="h-4 w-4 text-accent" />
        {contactLinks.phone}
      </a>
      <a
        href={contactLinks.mailto}
        className="flex min-h-[44px] items-center gap-1 text-sm text-slate-600"
      >
        <Mail className="h-4 w-4 text-accent" />
        <span className="max-w-[140px] truncate">{contactLinks.email}</span>
      </a>
    </div>
  );
}

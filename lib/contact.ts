import { contact } from "./site";

export const contactLinks = {
  tel: `tel:${contact.tel}`,
  phone: contact.phone,
  email: contact.email,
  mailto: `mailto:${contact.email}`,
  whatsapp: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`,
  whatsappWeb: `https://web.whatsapp.com/send?phone=${contact.whatsapp.replace(/\D/g, "")}`,
};

export function mailtoWithSubject(subject: string) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

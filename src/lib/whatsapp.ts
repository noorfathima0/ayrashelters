import { siteConfig } from "@/config/site";

export function getWhatsAppUrl(
  message = "Hello Ayra Shelters, I would like to know more about your services."
) {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
import { MessageCircle, Mail } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/2348032199987";
const EMAIL = "olivefoods@gmail.com";
const MAIL_URL = `mailto:${EMAIL}?subject=Inquiry%20about%20refrigerator%20parts`;

export function ContactButtons({ size = "default" }: { size?: "default" | "lg" }) {
  const padding = size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm";
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-2 rounded-full bg-[color:var(--whatsapp)] font-medium text-white shadow-[var(--shadow-soft)] transition-all hover:scale-105 hover:shadow-[var(--shadow-elegant)] ${padding}`}
      >
        <MessageCircle className="h-4 w-4" />
        Chat on WhatsApp
      </a>
      <a
        href={MAIL_URL}
        className={`group inline-flex items-center gap-2 rounded-full bg-[color:var(--gmail)] font-medium text-white shadow-[var(--shadow-soft)] transition-all hover:scale-105 hover:shadow-[var(--shadow-elegant)] ${padding}`}
      >
        <Mail className="h-4 w-4" />
        Email Us
      </a>
    </div>
  );
}

export const CONTACT = { WHATSAPP_URL, EMAIL, MAIL_URL };

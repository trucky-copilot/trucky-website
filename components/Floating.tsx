"use client";

import { CONTACT, type Lang } from "@/lib/i18n";

export function FloatingActions({ lang }: { lang: Lang }) {
  const msg = lang === "es" ? CONTACT.whatsapp_msg_es : CONTACT.whatsapp_msg_en;
  const waHref = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
  return (
    <div className="fab-stack">
      <a
        href={waHref}
        target="_blank"
        rel="noopener"
        className="fab-wa-logo"
        aria-label={lang === "es" ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"}
      >
        <img src="/whatsapp-logo.png" alt="" width={62} height={62} />
      </a>
    </div>
  );
}

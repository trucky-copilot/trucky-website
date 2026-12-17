import { Icon } from "./Icons";
import { I18N, CONTACT, type Lang } from "@/lib/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = I18N[lang].footer;
  const wa = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`;
  return (
    <footer className="ftr">
      <div className="container-tr">
        <div className="ftr-grid">
          <div className="ftr-brand">
            <a href="#top" className="ftr-logo" aria-label="Trucky">
              <img className="ftr-logo-claro" src="/logo-trucky-purple.png" alt="Trucky" />
              <img className="ftr-logo-oscuro" src="/logo-trucky.png" alt="" aria-hidden="true" />
            </a>
            <p className="ftr-tag">{t.tagline}</p>
            <div className="ftr-socials">
              <a href={CONTACT.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <Icon name="instagram" width={17} height={17} />
              </a>
              <a href={CONTACT.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                <Icon name="facebook" width={17} height={17} />
              </a>
              <a href={CONTACT.tiktok} target="_blank" rel="noopener" aria-label="TikTok">
                <Icon name="tiktok" width={17} height={17} />
              </a>
              <a href={wa} target="_blank" rel="noopener" aria-label="WhatsApp">
                <Icon name="whatsapp" width={17} height={17} />
              </a>
            </div>
          </div>
          <div className="ftr-col">
            <h5>{t.product}</h5>
            {t.product_links.map((l, i) => (
              <a key={i} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="ftr-col">
            <h5>{t.company}</h5>
            {t.company_links.map((l, i) => (
              <a key={i} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="ftr-col">
            <h5>{t.legal}</h5>
            {t.legal_links.map((l, i) => (
              <a key={i} href={`${l.href}?lang=${lang}`}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="ftr-bottom">
          <span>{t.copyright}</span>
          <div className="ftr-contact">
            <a href={`mailto:${CONTACT.email}`}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {CONTACT.email}
            </a>
            <a href={wa} target="_blank" rel="noopener">
              <Icon name="whatsapp" width={15} height={15} />
              {CONTACT.whatsapp_display}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

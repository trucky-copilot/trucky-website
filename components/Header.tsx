"use client";


import { AccountButton } from "./AccountButton";
import { APP_URL } from "@/lib/app-url.mjs";
import { useEffect, useRef, useState } from "react";
import { Icon, Logo } from "./Icons";
import { I18N, type Lang } from "@/lib/i18n";

type Props = {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: "auto" | "light" | "dark";
  setTheme: (t: "auto" | "light" | "dark") => void;
  onOpenDemo: () => void;
};

export function Header({ lang, setLang, theme, setTheme, onOpenDemo }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Si el menú de cuenta ("Cerrar sesión") está abierto, el menú no se esconde.
  const accountMenuOpen = useRef(false);
  const t = I18N[lang];

  useEffect(() => {
    const TOP_ZONE = 80; // arriba del todo el menú siempre se ve
    const MIN_DELTA = 8; // ignora movimientos pequeños (temblor del dedo o del mouse)
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y <= TOP_ZONE) {
        setHidden(false);
        lastY = y;
        return;
      }
      const delta = y - lastY;
      if (Math.abs(delta) < MIN_DELTA) return; // se acumula hasta superar el mínimo
      if (delta > 0) {
        if (!accountMenuOpen.current) setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const isDark =
    theme === "dark" ||
    (theme === "auto" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <nav
      className={`nav ${scrolled ? "scrolled" : ""} ${hidden ? "nav-hidden" : ""}`}
      // Si alguien navega con el teclado dentro del menú, se muestra.
      onFocus={() => setHidden(false)}
    >
      <div className="nav-inner">
        <a href="#top" className="nav-logo" style={{ display: "flex" }}>
          <Logo height={26} />
        </a>
        <div className="nav-links">
          <a href="#solution" className="link">
            {t.nav.product}
          </a>
          <a href="#how" className="link">
            {t.nav.how}
          </a>
          <a href="#academias" className="link">
            {t.nav.academies}
          </a>
          <a href="#pricing" className="link">
            {t.nav.pricing}
          </a>
          <a href="#faq" className="link">
            {t.nav.faq}
          </a>
        </div>
        <div className="nav-tools">
          <AccountButton
            lang={lang}
            onMenuOpenChange={(open) => {
              accountMenuOpen.current = open;
              if (open) setHidden(false);
            }}
          />

          <div className="lang-toggle" role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
            <button
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
              aria-label="English"
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              className={lang === "es" ? "active" : ""}
              onClick={() => setLang("es")}
              aria-label="Español"
              aria-pressed={lang === "es"}
            >
              ES
            </button>
          </div>
          <button
            className="icon-btn desktop-only"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            <Icon name={isDark ? "sun" : "moon"} width={20} height={20} />
          </button>
          {/* Acceso directo a la aplicación: siempre visible. */}
          <a className="btn nav-app-btn" href={APP_URL} target="_blank" rel="noopener noreferrer">
            <img className="nav-app-logo" src="/logo-trucky-halcon.png" alt="" width={240} height={165} />
            <span className="nav-app-label">Trucky App</span>
          </a>
          <button className="btn nav-demo-btn" onClick={onOpenDemo} aria-label={t.nav.cta}>
            <span className="nav-demo-full">{t.nav.cta}</span>
            <span className="nav-demo-short" aria-hidden="true">Demo</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

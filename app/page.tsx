"use client";

import { useEffect, useState } from "react";

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import {
  Problem,
  WhoItsFor,
  Solution,
  HowItWorks,
  Academies,
  Pricing,
  FAQ,
  FinalCTA,
} from "@/components/Sections";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/Floating";
import { DemoModal } from "@/components/DemoModal";
import type { Lang } from "@/lib/i18n";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("es");
  const [theme, setTheme] = useState<"auto" | "light" | "dark">("auto");
  const [demoSent, setDemoSent] = useState(false);
  useEffect(() => { setDemoSent(new URLSearchParams(window.location.search).get("demo") === "sent"); }, []);
  const [demoOpen, setDemoOpen] = useState(false);

  // Hydrate persisted state after mount
  useEffect(() => {
    const queryLang = new URLSearchParams(window.location.search).get("lang");
    const elegido = queryLang === "en" || queryLang === "es" ? queryLang : localStorage.getItem("trucky_lang");
    // Sin idioma elegido: español si el navegador está en español; en cualquier otro caso, inglés.
    const savedLang = (elegido === "en" || elegido === "es" ? elegido : navigator.language?.toLowerCase().startsWith("es") ? "es" : "en") as Lang;
    const savedTheme = localStorage.getItem("trucky_theme") as
      | "auto"
      | "light"
      | "dark"
      | null;
    if (savedLang) setLang(savedLang);
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem("trucky_lang", lang);
    document.documentElement.lang = lang;
    // Título y descripción de la pestaña en el idioma de la página.
    document.title = lang === "en" ? "Trucky — Your copilot on the road" : "Trucky — Tu copiloto en la carretera";
    document.querySelector('meta[name="description"]')?.setAttribute("content", lang === "en"
      ? "AI Document Verifier. Reads your Rate Confirmations, catches errors, and warns you before you sign."
      : "Verificador de Documentos con IA. Lee tus Rate Confirmations, detecta errores, y te avisa antes de firmar.");
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("trucky_theme", theme);
    if (theme === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        onOpenDemo={() => window.location.assign(`/demo?lang=${lang}`)}
      />
      <main>
        {demoSent && <p role="status" style={{position:"fixed",bottom:24,left:24,zIndex:200,padding:20,background:"#24163b",color:"white",borderRadius:16}}>{lang === "en" ? "Request sent. Check your inbox and spam folder." : "Solicitud enviada. Revisa tu correo y la carpeta de spam."}</p>}
        <Hero lang={lang} onOpenDemo={() => window.location.assign(`/demo?lang=${lang}`)} />
        <Problem lang={lang} />
        <WhoItsFor lang={lang} />
        <Solution lang={lang} />
        <HowItWorks lang={lang} />

        <Academies lang={lang} onOpenDemo={() => window.location.assign(`/demo?lang=${lang}`)} />
        <Pricing lang={lang} />
        <FAQ lang={lang} />
        <FinalCTA lang={lang} onOpenDemo={() => window.location.assign(`/demo?lang=${lang}`)} />
      </main>
      <Footer lang={lang} />
      <FloatingActions lang={lang} />
      {demoOpen && <DemoModal lang={lang} onClose={() => setDemoOpen(false)} />}
    </>
  );
}

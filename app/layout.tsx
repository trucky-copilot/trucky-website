import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trucky — Tu copiloto en la carretera",
  description:
    "Verificador de Documentos con IA. Lee tus Rate Confirmations, detecta errores, y te avisa antes de firmar.",
  // Versiones en español e inglés de la misma página (hreflang).
  metadataBase: new URL("https://www.trucky-ai.com"),
  alternates: { languages: { es: "/?lang=es", en: "/?lang=en", "x-default": "/" } },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700;800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

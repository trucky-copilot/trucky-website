"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { I18N, type Lang } from "@/lib/i18n";

type Props = {
  lang: Lang;
  onOpenDemo: () => void;
};

// Video de fondo de la portada: horizontal para pantallas grandes, vertical (9:16) para celular.
const HERO_MEDIA = {
  desktop: {
    mp4: "/hero-trucky-desierto.mp4",
    webm: "/hero-trucky-desierto.webm",
    poster: "/hero-trucky-desierto-poster.jpg",
  },
  mobile: {
    mp4: "/hero-trucky-desierto-movil.mp4",
    webm: "/hero-trucky-desierto-movil.webm",
    poster: "/hero-trucky-desierto-movil-poster.jpg",
  },
};
const MOBILE_MQ = "(max-width: 600px) and (orientation: portrait)";
const REDUCED_MQ = "(prefers-reduced-motion: reduce)";
// El archivo empieza con 0,5 s de fundido desde negro (para que el bucle no se note);
// la primera vez arrancamos justo después, en el mismo cuadro que muestra la imagen fija.
const FIRST_START = 0.5;

export function Hero({ lang, onOpenDemo }: Props) {
  const t = I18N[lang].hero;
  const videoRef = useRef<HTMLVideoElement>(null);
  // null = todavía no se carga el video (solo se ve la imagen fija).
  const [variant, setVariant] = useState<"desktop" | "mobile" | null>(null);
  const [playing, setPlaying] = useState(false);

  // Cargar el video solo cuando el resto de la página ya terminó de cargar,
  // y nunca si la persona pidió "reducir movimiento" o ahorro de datos.
  useEffect(() => {
    const reduce = window.matchMedia(REDUCED_MQ);
    const mobile = window.matchMedia(MOBILE_MQ);
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let idleId: number | undefined;
    let cancelled = false;

    const start = () => {
      if (cancelled || reduce.matches || saveData) return;
      setVariant(mobile.matches ? "mobile" : "desktop");
    };
    const schedule = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) idleId = ric(start, { timeout: 2000 });
      else idleId = window.setTimeout(start, 200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    // Si cambia la orientación del celular, usar la versión que corresponde.
    const onMobileChange = () => setVariant((v) => (v ? (mobile.matches ? "mobile" : "desktop") : v));
    // Si se activa "reducir movimiento" con la página abierta, detener el video.
    const onReduceChange = () => {
      if (reduce.matches) {
        videoRef.current?.pause();
        setVariant(null);
        setPlaying(false);
      } else start();
    };
    mobile.addEventListener("change", onMobileChange);
    reduce.addEventListener("change", onReduceChange);
    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) {
        const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
        if (cic) cic(idleId);
        window.clearTimeout(idleId);
      }
      mobile.removeEventListener("change", onMobileChange);
      reduce.removeEventListener("change", onReduceChange);
    };
  }, []);

  // Poner el archivo del video y reproducirlo (en silencio: requisito de iPhone y Android).
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !variant) return;
    const media = HERO_MEDIA[variant];
    const webmOk = v.canPlayType("video/webm; codecs=\"vp9\"") === "probably";
    setPlaying(false); // mientras carga el archivo nuevo se ve la imagen fija
    v.muted = true;
    v.src = webmOk ? media.webm : media.mp4;
    const onMeta = () => {
      if (v.currentTime < FIRST_START) v.currentTime = FIRST_START;
      v.play().catch(() => {});
    };
    v.addEventListener("loadedmetadata", onMeta, { once: true });
    v.load();

    // Pausar cuando la portada no se ve (ahorra batería y procesador).
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => {
      v.removeEventListener("loadedmetadata", onMeta);
      io.disconnect();
    };
  }, [variant]);

  return (
    <section className="hero-cinematic" id="top">
      <div className="hero-video-wrap">
        <div className="hero-media">
          {/* Imagen fija: se ve mientras carga el video y con "reducir movimiento". */}
          <picture>
            <source media={MOBILE_MQ} srcSet={HERO_MEDIA.mobile.poster} />
            <img
              className="hero-poster"
              src={HERO_MEDIA.desktop.poster}
              alt=""
              width={1280}
              height={720}
              fetchPriority="high"
            />
          </picture>
          <video
            ref={videoRef}
            className={`hero-video${playing ? " is-playing" : ""}`}
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
          />
        </div>
        <div className="hero-vignette" />
        <div className="hero-gradient-overlay" />
      </div>

      <div className="hero-content">
        <div className="container-tr">
          <h1 className="hero-title">
            {t.title_1}
            <span className="hero-title-2">{t.title_2}</span>
            {t.title_3}
          </h1>
          <p className="hero-sub">{t.subtitle}</p>
          <div className="hero-cta">
            <button className="btn btn-primary btn-lg" onClick={onOpenDemo}>
              {t.cta_primary}
              <Icon name="arrowRight" width={18} height={18} />
            </button>
            <a className="btn btn-ghost-light btn-lg" href="#how">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.2)",
                  fontSize: 9,
                  paddingLeft: 2,
                }}
              >
                ▶
              </span>
              {t.cta_secondary}
            </a>
          </div>
          <p className="hero-microtrust">
            <span className="hero-microtrust-check" aria-hidden="true">
              <Icon name="check" width={11} height={11} />
            </span>
            {t.microtrust}
          </p>
        </div>
      </div>
    </section>
  );
}

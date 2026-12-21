"use client";

import { PlanCheckoutButton } from "./PlanCheckoutButton";
import { APP_URL } from "@/lib/app-url.mjs";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { I18N, type Lang } from "@/lib/i18n";

const WHO_IMAGES = [
  "/who-1-empieza.jpg",
  "/who-2-experiencia.jpg",
  "/who-3-academia-v2.jpg",
];

const PROBLEM_STEPS = 3;

function RateConDoc({ step, focus }: { step: number; focus?: boolean }) {
  // focus: marca los puntos que sigue la lupa (solo en el documento visible)
  const f = (i: number) => (focus ? { "data-focus": i } : {});
  return (
    <>
      <div className="pr-doc-head">
        <div className="pr-broker">
          <div className="pr-broker-mark">PR</div>
          <div>
            <b>PACIFIC RIDGE LOGISTICS</b>
            <span>MC 000000 · Broker</span>
          </div>
        </div>
        <div className="pr-doc-title">
          <b>RATE CONFIRMATION</b>
          <span>Load #48213 · 12/15/2026</span>
        </div>
      </div>
      <div className="pr-route">
        <div>
          <div className="pr-k">Pickup</div>
          <div className="pr-v">Dallas, TX<small>Dec 16 · 08:00</small></div>
        </div>
        <div>
          <div className="pr-k">Delivery</div>
          <div className="pr-v">Atlanta, GA<small>Dec 17 · 14:00</small></div>
        </div>
      </div>
      <table className="pr-table">
        <tbody>
          <tr className={step === 0 ? "is-hit" : undefined}>
            <td>Linehaul</td>
            <td><span {...f(0)}>$1,850.00</span></td>
          </tr>
          <tr>
            <td>Fuel surcharge</td>
            <td>Included</td>
          </tr>
          <tr className={step === 1 ? "is-hit is-warn" : undefined}>
            <td>Detention</td>
            <td><span {...f(1)}>Not listed</span></td>
          </tr>
          <tr className="pr-total">
            <td>Total</td>
            <td>$1,850.00</td>
          </tr>
        </tbody>
      </table>
      <p className={`pr-terms${step === 2 ? " is-hit" : ""}`}>
        <b>Payment terms:</b> <span {...f(2)}>Net 45 days</span> after receipt of signed POD and original invoice.
      </p>
      <div className="pr-fine" aria-hidden="true">
        <div style={{ width: "96%" }} />
        <div style={{ width: "88%" }} />
        <div style={{ width: "70%" }} />
      </div>
      <div className="pr-sign">
        <span>Carrier signature</span>
        <span>Date</span>
      </div>
    </>
  );
}

export function Problem({ lang }: { lang: Lang }) {
  const t = I18N[lang].problem;
  const [step, setStep] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const docRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<{ sx: number; sy: number; dx: number; dy: number } | null>(null);

  // Cambia de problema cada 5,5 s solo mientras la sección está a la vista.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = stageRef.current;
    if (!stage) return;
    let timer: number | undefined;
    const io = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        timer = window.setInterval(() => setStep((s) => (s + 1) % PROBLEM_STEPS), 5500);
      }
    }, { threshold: 0.3 });
    io.observe(stage);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  // Mueve la lupa (con aumento real) hasta el problema activo.
  useEffect(() => {
    const stage = stageRef.current, doc = docRef.current, lens = lensRef.current, zoom = zoomRef.current;
    if (!stage || !doc || !lens || !zoom) return;
    let raf = 0;

    const target = () => {
      const el = doc.querySelector<HTMLElement>(`[data-focus="${step}"]`);
      if (!el) return null;
      const s = stage.getBoundingClientRect(), d = doc.getBoundingClientRect(), r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      return { sx: cx - s.left, sy: cy - s.top, dx: cx - d.left, dy: cy - d.top };
    };
    const place = (p: { sx: number; sy: number; dx: number; dy: number }) => {
      const zoomLevel = window.innerWidth <= 900 ? 1.4 : 1.75;
      const size = lens.offsetWidth;
      const ring = parseFloat(getComputedStyle(lens.firstElementChild as Element).borderTopWidth) || 0;
      const inner = size - 2 * ring;
      zoom.style.width = `${doc.offsetWidth}px`;
      lens.style.transform = `translate(${p.sx - size / 2}px, ${p.sy - size / 2}px)`;
      zoom.style.transform = `translate(${inner / 2 - p.dx * zoomLevel}px, ${inner / 2 - p.dy * zoomLevel}px) scale(${zoomLevel})`;
    };

    const to = target();
    if (!to) return;
    const from = posRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!from || reduce) {
      posRef.current = to;
      place(to);
    } else {
      const t0 = performance.now(), dur = 1400;
      const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
      const tick = (now: number) => {
        const k = ease(Math.min(1, (now - t0) / dur));
        const p = {
          sx: from.sx + (to.sx - from.sx) * k,
          sy: from.sy + (to.sy - from.sy) * k,
          dx: from.dx + (to.dx - from.dx) * k,
          dy: from.dy + (to.dy - from.dy) * k,
        };
        posRef.current = p;
        place(p);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    const onResize = () => {
      cancelAnimationFrame(raf);
      const p = target();
      if (p) {
        posRef.current = p;
        place(p);
      }
    };
    window.addEventListener("resize", onResize);
    // Recalcula cuando cargan las fuentes (cambian las medidas del texto).
    document.fonts?.ready.then(onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [step, lang]);

  return (
    <section className="problem" id="problem">
      <div className="container-tr">
        <div className="pr-grid">
          <div>
            <span className="pr-eyebrow">{t.tag}</span>
            <h2 className="pr-title">{t.title}</h2>
            <p className="pr-lead">
              {t.lead_1}
              <strong>{t.lead_2}</strong>
            </p>
            <div className="pr-chips">
              {t.chips.map((c, i) => (
                <span key={i} className={`pr-chip${step === i ? " is-on" : ""}`}>
                  <i aria-hidden="true" />
                  {c}
                </span>
              ))}
            </div>
            <a className="pr-link" href="#how">
              {t.link} <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="pr-stage" ref={stageRef}>
            <div className="pr-doc" ref={docRef} role="img" aria-label={t.doc_label}>
              <RateConDoc step={step} focus />
            </div>

            <div className="pr-lens" ref={lensRef} aria-hidden="true">
              <div className="pr-glass">
                <div className="pr-zoom" ref={zoomRef}>
                  <div className="pr-doc">
                    <RateConDoc step={step} />
                  </div>
                </div>
              </div>
              <div className="pr-handle" />
            </div>

            <div className="pr-verdict" aria-label={t.card_label}>
              <div className="pr-verdict-top">
                <div className="pr-verdict-ico">
                  <img src="/logo-trucky-halcon.png" alt="" width={240} height={165} />
                </div>
                <div>
                  <b>{t.card_title}</b>
                  <span>{t.card_sub}</span>
                </div>
              </div>
              <ul>
                {t.items.map((it, i) => (
                  <li key={i} className={`${i === 1 ? "is-warn" : ""}${step === i ? " is-on" : ""}`}>
                    <i aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhoItsFor({ lang }: { lang: Lang }) {
  const t = I18N[lang].who;
  const [c1, c2, c3] = t.cards;
  return (
    <section className="who" id="who">
      <div className="container-tr">
        <div className="who-head">
          <span className="who-eyebrow">{t.tag}</span>
          <h2 className="who-title">{t.title}</h2>
          <p className="who-lead">{t.lead}</p>
        </div>

        <div className="who-grid">
          {/* 1 · Dispatcher que empieza */}
          <article className="who-card">
            <div className="who-media">
              <img src={WHO_IMAGES[0]} alt={c1.alt} width={1400} height={1045} loading="lazy" decoding="async" />
            </div>
            <div className="who-ui" aria-hidden="true">
              <div className="who-ui-top"><b>{t.ui1.title}</b><span>{t.ui1.meta}</span></div>
              <div className="who-ui-row"><span className="who-ui-n">Rodríguez Trucking</span><span className="who-pill is-ok">{t.ui1.ready}</span></div>
              <div className="who-ui-row"><span className="who-ui-n">JL Freight LLC</span><span className="who-pill is-warn">{t.ui1.expiring}</span></div>
              <div className="who-ui-row"><span className="who-ui-n">Mesa Transport</span><span className="who-pill is-ok">{t.ui1.ready}</span></div>
            </div>
            <div className="who-body">
              <span className="who-badge">{c1.badge}</span>
              <h3>{c1.role}</h3>
              <p>{c1.desc}</p>
            </div>
          </article>

          {/* 2 · Dispatcher con experiencia */}
          <article className="who-card">
            <div className="who-media">
              <img src={WHO_IMAGES[1]} alt={c2.alt} width={1400} height={1045} loading="lazy" decoding="async" />
            </div>
            <div className="who-ui" aria-hidden="true">
              <div className="who-ui-top"><b>{t.ui2.title}</b><span>Dallas → Atlanta</span></div>
              <div className="who-ui-row"><span className="who-ui-n">{t.ui2.pays}</span><span className="who-mono">$1.92 / mi</span></div>
              <div className="who-ui-row"><span className="who-ui-n">{t.ui2.cost}</span><span className="who-mono">$2.12 / mi</span></div>
              <div className="who-ui-alert"><i />{t.ui2.alert}</div>
            </div>
            <div className="who-body">
              <span className="who-badge">{c2.badge}</span>
              <h3>{c2.role}</h3>
              <p>{c2.desc}</p>
            </div>
          </article>

          {/* 3 · Academias */}
          <article className="who-card">
            <div className="who-media">
              <img src={WHO_IMAGES[2]} alt={c3.alt} width={1400} height={1045} loading="lazy" decoding="async" />
            </div>
            <div className="who-ui" aria-hidden="true">
              <div className="who-ui-top"><b>{t.ui3.title}</b><span>María G.</span></div>
              <div className="who-ui-row"><span className="who-ui-n">{t.ui3.reviewed}</span><span className="who-pill is-ok">{t.ui3.found}</span></div>
              <div className="who-ui-row">
                <span className="who-ui-n">{t.ui3.score}</span>
                <span className="who-score"><span className="who-score-bar"><span /></span><b>92</b></span>
              </div>
            </div>
            <div className="who-body">
              <span className="who-badge">{c3.badge}</span>
              <h3>{c3.role}</h3>
              <p>{c3.desc}</p>
              <a className="who-link" href="#academias">
                {c3.link} <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Solution({ lang }: { lang: Lang }) {
  const t = I18N[lang].solution;
  const svg = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true
  };
  return (
    <section className="sol" id="solution">
      <div className="container-tr">
        <div className="sol-head">
          <span className="sol-eyebrow">{t.tag}</span>
          <h2 className="sol-title">{t.title}</h2>
          <p className="sol-lead">{t.subtitle}</p>
        </div>

        <div className="sol-bento">
          {/* Pieza ancha: revisión del contrato */}
          <article className="sol-tile sol-contract">
            <div className="sol-intro">
              <div className="sol-tile-head">
                <span className="sol-ico">
                  <svg {...svg}>
                    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                    <path d="M14 3v5h5" />
                    <path d="m9 14 2 2 4-4" />
                  </svg>
                </span>
                <h3>{t.contract.title}</h3>
              </div>
              <p>{t.contract.desc}</p>
            </div>
            <div className="sol-ui sol-doc" aria-hidden="true">
              <div className="sol-ui-top">
                <b>{t.contract.label}</b>
                <span>{t.contract.load}</span>
              </div>
              <i className="sol-line" style={{ width: "92%" }} />
              <i className="sol-line" style={{ width: "78%" }} />
              {t.contract.flags.map((f, i) => (
                <div key={f.text}>
                  <div className={`sol-flag is-${f.tone}`}>
                    <i />
                    {f.text}
                    <em>{f.value}</em>
                  </div>
                  <i className="sol-line" style={{ width: ["86%", "70%", "88%"][i] }} />
                </div>
              ))}
              <div className="sol-doc-foot">
                <b>{t.contract.foot}</b>
                <span>{t.contract.cta}</span>
              </div>
            </div>
          </article>

          {/* Precio por camión */}
          <article className="sol-tile">
            <div className="sol-tile-head">
              <span className="sol-ico">
                <svg {...svg}>
                  <path d="M12 14l4-4" />
                  <path d="M3.3 19a9 9 0 1 1 17.4 0" />
                </svg>
              </span>
              <h3>{t.rpm.title}</h3>
            </div>
            <p>{t.rpm.desc}</p>
            <div className="sol-ui sol-rpm" aria-hidden="true">
              <div className="sol-ui-top">
                <b>{t.rpm.truck}</b>
                <span>{t.rpm.trip}</span>
              </div>
              <div className="sol-rpm-big">
                <strong>{t.rpm.value}</strong>
                <span>{t.rpm.per}</span>
              </div>
              <div className="sol-meter">
                <i className="sol-meter-fill" />
                <i className="sol-meter-goal" />
              </div>
              <div className="sol-meter-labels">
                <span>$0</span>
                <b>{t.rpm.goal}</b>
              </div>
              <div className="sol-alert">
                <i />
                {t.rpm.alert}
              </div>
            </div>
          </article>

          {/* Cada empresa en su lugar */}
          <article className="sol-tile">
            <div className="sol-tile-head">
              <span className="sol-ico">
                <svg {...svg}>
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
              </span>
              <h3>{t.companies.title}</h3>
            </div>
            <p>{t.companies.desc}</p>
            <div className="sol-ui sol-emp" aria-hidden="true">
              <div className="sol-tabs">
                {t.companies.tabs.map((name, i) => (
                  <span key={name} className={i === 0 ? "is-on" : undefined}>
                    {name}
                  </span>
                ))}
              </div>
              {t.companies.trucks.map((tr) => (
                <div key={tr.name} className="sol-truck">
                  <span>{tr.name}</span>
                  <b>{tr.amount}</b>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks({ lang }: { lang: Lang }) {
  const t = I18N[lang].how;
  const truckImgs = ["/camion-03-flatbed.jpg", "/camion-07-dryvan.jpg", "/camion-11-reefer.jpg"];
  const fragments = [
    // Paso 1: elegir el camión y sus números
    <div key="ui1" className="hw-ui">
      <div className="hw-fleet">
        {t.ui1.trucks.map((tr, i) => (
          <span key={tr.name} className={`hw-truck${i === 1 ? " is-on" : ""}`}>
            <img src={truckImgs[i]} alt={tr.alt} width={640} height={480} loading="lazy" decoding="async" />
            <small>{tr.name}</small>
          </span>
        ))}
      </div>
      <div className="hw-ui-top">
        <b>{t.ui1.trucks[1].name}</b>
        <span className="hw-ok">{t.ui1.saved}</span>
      </div>
      <div className="hw-row">
        <span>{t.ui1.cost}</span>
        <b>$2.12</b>
      </div>
      <div className="hw-row">
        <span>{t.ui1.goal}</span>
        <b>$3.00 / mi</b>
      </div>
    </div>,
    // Paso 2: subir la rate con o preguntar
    <div key="ui2" className="hw-ui" aria-hidden="true">
      <div className="hw-file">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
        </svg>
        <div>
          <b>{t.ui2.file}</b>
          <small>{t.ui2.meta}</small>
        </div>
      </div>
      <div className="hw-or">{t.ui2.or}</div>
      <div className="hw-bubble">{t.ui2.ask}</div>
    </div>,
    // Paso 3: el veredicto en semáforo
    <div key="ui3" className="hw-ui" aria-hidden="true">
      <div className="hw-lights">
        {t.ui3.lights.map((l, i) => (
          <span key={l} className={`hw-light is-${["g", "y", "r"][i]}${i === 1 ? " is-on" : ""}`}>
            <i />
            {l}
          </span>
        ))}
      </div>
      <div className="hw-verdict">
        <b>{t.ui3.title}</b>
        <span>
          {t.ui3.pays} <em>$2.77</em> {t.ui3.mid} <em>$3.00</em>. {t.ui3.ask} <em>$3,085</em> {t.ui3.end}
        </span>
      </div>
    </div>
  ];
  return (
    <section className="hw" id="how">
      <div className="container-tr">
        <div className="hw-head">
          <span className="hw-eyebrow">{t.tag}</span>
          <h2 className="hw-title">{t.title}</h2>
        </div>
        <ol className="hw-steps">
          {t.steps.map((s, i) => (
            <li key={s.title} className="hw-step">
              <span className="hw-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              {fragments[i]}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Academies({ lang, onOpenDemo }: { lang: Lang; onOpenDemo: () => void }) {
  const t = I18N[lang].academies;
  return (
    <section className="academies" id="academias">
      <div className="container-tr">
        <div className="section-header-center">
          <span className="ac-eyebrow">{t.tag}</span>
          <h2 className="h2" style={{ marginTop: 20 }}>{t.title}</h2>
          <p className="section-sub">{t.text}</p>
          <button className="btn btn-primary btn-lg academy-cta" onClick={onOpenDemo}>
            {t.cta}
            <Icon name="arrowRight" width={18} height={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export function Pricing({ lang }: { lang: Lang }) {
  const t = I18N[lang].pricing;
  // El pago con Stripe hoy solo cobra mensual. En "Anual" el botón lleva a la demo
  // hasta que existan los precios anuales en Stripe. Abre en Mensual para que el botón vaya a Stripe.
  const [annual, setAnnual] = useState(false);
  return (
    <section className="prc" id="pricing">
      <div className="container-tr">
        <div className="prc-head">
          <h2 className="prc-title">{t.title}</h2>
          <p className="prc-lead">{t.subtitle}</p>
        </div>
        <div className="prc-bill">
          <div className="prc-toggle" role="group" aria-label={`${t.monthly} / ${t.annual}`}>
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>
              {t.monthly}
            </button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>
              {t.annual} <span className="prc-pill">{t.save}</span>
            </button>
          </div>
        </div>
        <div className="prc-plans">
          {t.plans.map((p, i) => (
            <article key={i} className={`prc-plan${p.highlight ? " is-pop" : ""}`}>
              <div className="prc-tags">
                {p.highlight ? <span className="prc-tag-pop">{t.popular}</span> : <span />}
                {annual && <span className="prc-tag-save">{t.save}</span>}
              </div>
              <div className="prc-name-row">
                <h3 className="prc-name">{p.name}</h3>
                <span className="prc-trucks">{p.trucks}</span>
              </div>
              <p className="prc-desc">{p.desc}</p>
              <div className="prc-price">
                {annual && <s className="prc-old">{p.monthly}</s>}
                <span className="prc-num">{annual ? p.annual : p.monthly}</span>
                <span className="prc-per">{t.per}</span>
              </div>
              <p className="prc-billed">
                {annual ? `${t.billed_annual} ${p.annual_total}` : t.billed_monthly}
              </p>
              <p className="prc-gift">{p.gift}</p>
              {annual ? (
                <a className="prc-cta" href={`/demo?lang=${lang}`}>
                  {p.cta}
                </a>
              ) : (
                <PlanCheckoutButton plan={i === 0 ? "owner_op" : "fleet"} lang={lang} label={p.cta} className="prc-cta" />
              )}
              <div className="prc-list-h">{p.list_title}</div>
              <ul className="prc-list">
                {p.bullets.map((b, j) => (
                  <li key={j}>
                    <Icon name="check" width={16} height={16} />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="prc-note">{t.note}</p>
      </div>
    </section>
  );
}

export function FAQ({ lang }: { lang: Lang }) {
  const t = I18N[lang].faq;
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq">
      <div className="container-tr">
        <div className="faq-inner">
          <div>
            <span className="faq-eyebrow">{t.tag}</span>
            <h2 className="h2" style={{ marginTop: 20 }}>
              {t.title}
            </h2>
            <p className="section-sub" style={{ marginLeft: 0 }}>
              {t.subtitle}
            </p>
          </div>
          <div>
            {t.items.map((item, i) => (
              <div
                key={i}
                className={`faq-item ${open === i ? "open" : ""}`}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <div className="faq-q">
                  <span>{item.q}</span>
                  <span className="faq-toggle">{open === i ? "−" : "+"}</span>
                </div>
                <div className="faq-a">
                  <div className="faq-a-inner">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA({ lang, onOpenDemo }: { lang: Lang; onOpenDemo: () => void }) {
  const t = I18N[lang].cta;
  return (
    <section className="fcta" id="contact">
      <div className="container-tr">
        <div className="fcta-band">
          <div className="fcta-copy">
            <span className="fcta-eyebrow">{t.eyebrow}</span>
            <h2 className="fcta-title">{t.title}</h2>
            <p className="fcta-sub">{t.subtitle}</p>
            <button type="button" className="fcta-btn" onClick={onOpenDemo}>
              <Icon name="calendar" width={18} height={18} />
              {t.primary}
            </button>
          </div>

          {/* Vista de ejemplo del correo de la demo (decorativa) */}
          <div className="fcta-mail" aria-hidden="true">
            <div className="fcta-tools">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="5" rx="1" /><path d="M5 9v10h14V9M10 13h4" /></svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16v16H4zM4 8l8 5 8-5" /></svg>
              <span className="fcta-sp" />
              <small>{t.mail_count}</small>
            </div>
            <div className="fcta-head">
              <div className="fcta-subj">
                {t.mail_subject} <span className="fcta-tag">{t.mail_folder}</span>
              </div>
              <div className="fcta-sender">
                <span className="fcta-av"><img src="/logo-trucky-purple.png" alt="" /></span>
                <div className="fcta-who"><b>Trucky</b><br /><span>{t.mail_to}</span></div>
                <span className="fcta-when">{t.mail_time}</span>
              </div>
            </div>
            <div className="fcta-body">
              <div className="fcta-logo">
                <img src="/trucky-email-logo-v3.png" alt="" />
                <span className="fcta-pill">{t.mail_days}</span>
              </div>
              <div className="fcta-hero">
                <div className="fcta-photo">
                  <span className="fcta-status"><i />{t.mail_status}</span>
                </div>
                <div className="fcta-text">
                  <h4>{t.mail_title}</h4>
                  <p>{t.mail_text}</p>
                </div>
              </div>
              <div className="fcta-mcta">
                <span>{t.mail_cta}&nbsp;&nbsp;→</span>
                <small>{t.mail_note} <b>{new URL(APP_URL).host}</b></small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

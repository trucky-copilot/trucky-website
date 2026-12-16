export type Lang = "es" | "en";

export const CONTACT = {
  whatsapp: "+573115533824",
  whatsapp_display: "+57 311 553 3824",
  whatsapp_msg_es:
    "Hola! Quiero agendar una demo del Verificador de Documentos de Trucky.",
  whatsapp_msg_en:
    "Hi! I'd like to book a demo of Trucky's Document Verifier.",
  instagram: "https://www.instagram.com/trucky.ai",
  facebook: "https://www.facebook.com/share/1FWNZG9TeT/",
  tiktok: "https://www.tiktok.com/@trucky.ia",
  email: "trucky.road.copilot@gmail.com",
  calendly: "https://calendly.com/trucky-road-copilot/30min",
};

export const I18N = {
  es: {
    nav: {
      product: "Producto",
      how: "Cómo funciona",
      academies: "Para academias",
      pricing: "Precios",
      faq: "Preguntas",
      cta: "Solicitar Demo"
    },
    hero: {
      title_1: "Toma más camiones ",
      title_2: "sin trabajar más horas.",
      title_3: "",
      subtitle: "Trucky es la plataforma para dispatchers: revisa cada rate confirmation, te dice si una carga le paga a cada camión y lleva lo que genera cada empresa. En español y en inglés.",
      cta_primary: "Solicitar Demo",
      cta_secondary: "Ver cómo funciona",
      microtrust: "Hecho para dispatchers que manejan de 1 a 10 camiones."
    },
    problem: {
      tag: "El problema",
      title: "Lo que el broker no te dice está en la letra pequeña.",
      lead_1: "Una tarifa distinta, un detention que no aparece o un pago a 45 días. ",
      lead_2: "Una vez que firmas la rate con, ya no hay vuelta atrás.",
      chips: ["Tarifa distinta", "Detention sin incluir", "Pago a 45 días"],
      link: "Ver cómo lo revisa Trucky",
      card_title: "Trucky revisó esta rate con",
      card_sub: "3 problemas antes de firmar",
      items: ["Tarifa $250 menor a lo cotizado", "Detention no incluido", "Pago a 45 días"],
      doc_label: "Ejemplo de rate confirmation con tres problemas marcados: tarifa menor a lo cotizado, detention no incluido y pago a 45 días.",
      card_label: "Resultado de la revisión de Trucky"
    },
    who: {
      tag: "Para quién es",
      title: "Para el dispatcher que maneja varias empresas.",
      lead: "Ya sea que estés empezando, que tengas diez camiones o que enseñes a otros a despachar, Trucky trabaja como tú.",
      cards: [
        {
          badge: "1–4 camiones",
          role: "Dispatcher que empieza",
          desc: "Un sistema listo desde tu primer carrier, sin armar nada en Excel.",
          alt: "Dispatcher que empieza, hablando por teléfono desde su oficina en casa",
          link: ""
        },
        {
          badge: "5–10 camiones",
          role: "Dispatcher con experiencia",
          desc: "Más camiones por persona, sin cotizar nunca por debajo del costo de cada uno.",
          alt: "Dispatcher con experiencia revisando una carga en varios monitores",
          link: ""
        },
        {
          badge: "Academias",
          role: "Academias de dispatch",
          desc: "Tus alumnos practican con cargas y contratos reales.",
          alt: "Instructora de una academia de dispatch explicando a sus alumnos",
          link: "Conoce Trucky Academy"
        }
      ],
      ui1: { title: "Tus carriers", meta: "3 activos", ready: "Listo", expiring: "Seguro vence en 12 días" },
      ui2: { title: "Carga nueva", pays: "Paga", cost: "Tu costo · Camión 07", alert: "Paga $0.20 menos que el costo por milla de este camión." },
      ui3: { title: "Clase #12", reviewed: "Rate con revisada", found: "3 de 3 problemas", score: "Puntaje" }
    },
    solution: {
      tag: "La solución",
      title: "Tres cosas que cambian lo que ganas por carga.",
      subtitle: "La IA no decide por ti. Tú tienes la última palabra.",
      contract: {
        title: "Revisa cada contrato",
        desc: "Lee la rate confirmation y te marca cobros escondidos, accessorials que faltan y fechas mal puestas, antes de firmar.",
        label: "Rate con revisada",
        load: "Load #50917",
        flags: [
          { text: "Lumper no incluido", value: "−$180", tone: "red" },
          { text: "Fecha de pickup distinta a la acordada", value: "Dec 18", tone: "amber" },
          { text: "Sin pago por TONU", value: "$0", tone: "red" }
        ],
        foot: "3 cosas para negociar antes de firmar",
        cta: "Ver detalle"
      },
      rpm: {
        title: "Precio por camión",
        desc: "Calcula el RPM real, con millas cargadas y dead head, contra el costo por milla de cada camión.",
        truck: "Camión 07",
        trip: "$2,850 · 1,028 mi",
        value: "$2.77",
        per: "por milla",
        goal: "Meta $3.00",
        alert: "$0.23 por debajo de tu meta"
      },
      companies: {
        title: "Cada empresa en su lugar",
        desc: "Cada empresa con su copiloto, sus camiones, conductores y brokers, y lo que generó cada camión.",
        tabs: ["Rodríguez", "JL Freight", "Mesa"],
        trucks: [
          { name: "Camión 03 · Luis M.", amount: "$6,420" },
          { name: "Camión 07 · Ana R.", amount: "$5,980" },
          { name: "Camión 11 · Jorge P.", amount: "$4,150" }
        ]
      }
    },
    how: {
      tag: "En 3 pasos",
      title: "Así de simple.",
      steps: [
        {
          title: "Configura cada camión una vez",
          desc: "Pon su costo por milla y tu meta."
        },
        {
          title: "Sube la rate con o pregunta por una carga",
          desc: "PDF, foto o captura de pantalla, o con tus palabras."
        },
        {
          title: "Recibe el veredicto",
          desc: "Verde, amarillo o rojo, con los números de ese camión, antes de reservar."
        }
      ],
      ui1: {
        trucks: [
          { name: "Camión 03", alt: "Flatbed rojo" },
          { name: "Camión 07", alt: "Dry van blanco con remolque violeta" },
          { name: "Camión 11", alt: "Reefer azul oscuro" }
        ],
        saved: "✓ Guardado",
        cost: "Costo por milla",
        goal: "Tu meta"
      },
      ui2: {
        file: "rate-con-50917.pdf",
        meta: "Subido · 2 páginas",
        or: "o",
        ask: "¿Me conviene esta carga?"
      },
      ui3: {
        lights: ["Sí", "Negocia", "No"],
        title: "Negocia antes de firmar",
        pays: "Paga",
        mid: "por milla y tu meta es",
        ask: "Pide",
        end: "para llegar."
      }
    },
    academies: {
      tag: "Trucky Academy",
      title: "¿Tienes una academia de dispatch?",
      text: "Enseña con Trucky en tus clases, sin costo para la academia. Tus alumnos practican con cargas y contratos reales y empiezan con 1 mes gratis.",
      cta: "Quiero Trucky para mi academia"
    },
    pricing: {
      title: "Precios",
      subtitle: "Un plan por dispatcher, según cuántos camiones manejas.",
      monthly: "Mensual",
      annual: "Anual",
      save: "Ahorra 40%",
      per: "/ mes",
      billed_monthly: "Facturado cada mes",
      billed_annual: "Facturado al año:",
      popular: "Más popular",
      plans: [
        {
          name: "Inicial",
          trucks: "1 a 4 camiones",
          desc: "Para el dispatcher que empieza o maneja una flota chica.",
          monthly: "$29",
          annual: "$17",
          annual_total: "$204",
          gift: "",
          cta: "Empieza tu prueba gratis de 30 días",
          list_title: "Incluye",
          bullets: [
            "Copiloto de IA por cada empresa",
            "Verificador de rate confirmations",
            "Calculadora de costo por milla",
            "Registro de cargas por camión y por empresa",
            "En español y en inglés"
          ],
          highlight: false
        },
        {
          name: "Crecimiento",
          trucks: "5 a 10 camiones",
          desc: "Para el dispatcher con experiencia que lleva varias empresas.",
          monthly: "$99",
          annual: "$59",
          annual_total: "$708",
          gift: "Tu primer mes es gratis",
          cta: "Suscríbete",
          list_title: "Todo lo del plan Inicial, para hasta 10 camiones",
          bullets: [
            "Copiloto de IA por cada empresa",
            "Verificador de rate confirmations",
            "Calculadora de costo por milla",
            "Registro de cargas por camión y por empresa",
            "En español y en inglés"
          ],
          highlight: true
        }
      ],
      note: "Precios en dólares (USD)."
    },
    faq: {
      tag: "Preguntas frecuentes",
      title: "¿Aún tienes dudas?",
      subtitle: "Si no está aquí, escríbenos por WhatsApp.",
      items: [
        {
          q: "¿Qué documentos puedo revisar?",
          a: "Rate confirmations en PDF, foto o captura de pantalla."
        },
        {
          q: "¿Sirve si estoy empezando como dispatcher?",
          a: "Sí. Trucky está pensado para que tengas tu sistema listo desde el primer carrier, sin armarlo en Excel."
        },
        {
          q: "¿Se conecta con mi TMS?",
          a: "Hoy Trucky funciona por sí solo. Las integraciones las vamos sumando según lo que nos pidan los dispatchers."
        },
        {
          q: "¿Funciona en español?",
          a: "Sí. Toda la plataforma funciona en español y en inglés."
        },
        {
          q: "¿Qué pasa con mis datos?",
          a: "Tus datos son tuyos. En la demo te explicamos cómo los protegemos."
        },
        {
          q: "¿Puedo cancelar cuando quiera?",
          a: "Sí, sin contratos."
        },
        {
          q: "¿Cómo agendo una demo?",
          a: "Con el botón ‘Solicitar Demo’ o por WhatsApp. Completa el formulario y recibirás el enlace por correo."
        }
      ]
    },
    cta: {
      eyebrow: "Solicitar demo",
      title: "Pruébalo con una carga tuya.",
      subtitle: "Recibe el enlace por correo y explora Trucky a tu ritmo.",
      primary: "Solicitar Demo",
      mail_count: "1 de 24",
      mail_subject: "¡Aquí está la demo que solicitaste!",
      mail_folder: "Recibidos",
      mail_to: "para mí",
      mail_time: "10:24 (hace 1 minuto)",
      mail_days: "Demo · 30 días",
      mail_status: "Tu acceso está activo",
      mail_title: "Tu demo está lista.",
      mail_text: "Gracias por tu interés en Trucky. Tu próximo paso es explorar las herramientas para tu operación de transporte.",
      mail_cta: "Abrir mi demo",
      mail_note: "Inicia sesión con tu cuenta de Google ·"
    },
    footer: {
      tagline: "Tu copiloto en la carretera. Menos papeleo, más millas rodando.",
      product: "Producto",
      product_links: [
        { label: "Producto", href: "#solution" },
        { label: "Cómo funciona", href: "#how" },
        { label: "Precios", href: "#pricing" },
      ],
      company: "Compañía",
      company_links: [
        { label: "Preguntas frecuentes", href: "#faq" },
        { label: "Contacto", href: "#contact" },
      ],
      legal: "Legal",
      legal_links: [
        { label: "Privacidad", href: "/privacy" },
        { label: "Términos", href: "/terms" },
      ],
      copyright: "© 2026 Trucky. Todos los derechos reservados.",
    },
    modal: {
      title: "Agenda tu demo",
      sub: "Elige la forma que prefieras.",
      tab_form: "Formulario",
      tab_wa: "WhatsApp",
      tab_cal: "Calendario",
      field_name: "Nombre",
      field_email: "Email",
      field_phone: "Teléfono / WhatsApp",
      field_company: "Empresa (opcional)",
      field_msg: "¿Qué quieres ver en la demo?",
      submit: "Enviar solicitud",
      wa_submit: "Abrir WhatsApp",
      cal_desc: "Reserva un slot de 30 minutos en nuestro calendario.",
      close: "Cerrar",
    },
  },
  en: {
    nav: {
      product: "Product",
      how: "How it works",
      academies: "For academies",
      pricing: "Pricing",
      faq: "FAQ",
      cta: "Request Demo"
    },
    hero: {
      title_1: "Take on more trucks ",
      title_2: "without working more hours.",
      title_3: "",
      subtitle: "Trucky is the platform for truck dispatchers: it checks every rate confirmation, tells you if a load pays for each truck, and tracks what every company earns. In English and Spanish.",
      cta_primary: "Request Demo",
      cta_secondary: "See how it works",
      microtrust: "Built for dispatchers who run 1 to 10 trucks."
    },
    problem: {
      tag: "The problem",
      title: "What the broker won’t tell you is in the fine print.",
      lead_1: "A different rate, missing detention or a 45-day payment. ",
      lead_2: "Once you sign the rate con, there’s no going back.",
      chips: ["Rate mismatch", "Detention not included", "Net 45 payment"],
      link: "See how Trucky reviews it",
      card_title: "Trucky reviewed this rate con",
      card_sub: "3 issues before you sign",
      items: ["Rate $250 below your quote", "Detention not included", "Net 45 payment terms"],
      doc_label: "Sample rate confirmation with three issues flagged: rate below the quote, detention not included and Net 45 payment terms.",
      card_label: "Trucky review result"
    },
    who: {
      tag: "Who it’s for",
      title: "For dispatchers who run several companies.",
      lead: "Whether you’re just starting, running ten trucks or teaching others to dispatch, Trucky works the way you do.",
      cards: [
        {
          badge: "1–4 trucks",
          role: "New dispatchers",
          desc: "A ready-made system from your first carrier, no spreadsheet to build.",
          alt: "New dispatcher on the phone in a home office",
          link: ""
        },
        {
          badge: "5–10 trucks",
          role: "Experienced dispatchers",
          desc: "More trucks per person, and never a quote below what each truck costs to run.",
          alt: "Experienced dispatcher reviewing a load across several monitors",
          link: ""
        },
        {
          badge: "Academies",
          role: "Dispatcher academies",
          desc: "Your students practice with real loads and contracts.",
          alt: "Dispatch academy instructor teaching a small class",
          link: "Meet Trucky Academy"
        }
      ],
      ui1: { title: "Your carriers", meta: "3 active", ready: "Ready", expiring: "Insurance expires in 12 days" },
      ui2: { title: "New load", pays: "Pays", cost: "Your cost · Truck 07", alert: "Pays $0.20 less than this truck’s cost per mile." },
      ui3: { title: "Lesson #12", reviewed: "Rate con reviewed", found: "3 of 3 issues", score: "Score" }
    },
    solution: {
      tag: "The solution",
      title: "Three things that change what you make per load.",
      subtitle: "The AI never decides for you. You have the final say.",
      contract: {
        title: "Checks every contract",
        desc: "Reads the rate confirmation and flags hidden fees, missing accessorials and wrong dates before you sign.",
        label: "Rate con reviewed",
        load: "Load #50917",
        flags: [
          { text: "Lumper not included", value: "−$180", tone: "red" },
          { text: "Pickup date differs from what was agreed", value: "Dec 18", tone: "amber" },
          { text: "No TONU pay", value: "$0", tone: "red" }
        ],
        foot: "3 things to negotiate before you sign",
        cta: "See details"
      },
      rpm: {
        title: "Prices by truck",
        desc: "Calculates the real RPM, with loaded miles and dead head, against each truck’s cost per mile.",
        truck: "Truck 07",
        trip: "$2,850 · 1,028 mi",
        value: "$2.77",
        per: "per mile",
        goal: "Target $3.00",
        alert: "$0.23 below your target"
      },
      companies: {
        title: "Every company in its place",
        desc: "Each company with its own co-pilot, trucks, drivers and brokers, plus what every truck earned.",
        tabs: ["Rodríguez", "JL Freight", "Mesa"],
        trucks: [
          { name: "Truck 03 · Luis M.", amount: "$6,420" },
          { name: "Truck 07 · Ana R.", amount: "$5,980" },
          { name: "Truck 11 · Jorge P.", amount: "$4,150" }
        ]
      }
    },
    how: {
      tag: "In 3 steps",
      title: "It’s that simple.",
      steps: [
        {
          title: "Set up each truck once",
          desc: "Add its cost per mile and your target."
        },
        {
          title: "Upload the rate con or ask about a load",
          desc: "PDF, photo or screenshot, or in your own words."
        },
        {
          title: "Get the verdict",
          desc: "Green, yellow or red, based on that truck’s numbers, before you book."
        }
      ],
      ui1: {
        trucks: [
          { name: "Truck 03", alt: "Red flatbed" },
          { name: "Truck 07", alt: "White dry van with a violet trailer" },
          { name: "Truck 11", alt: "Dark blue reefer" }
        ],
        saved: "✓ Saved",
        cost: "Cost per mile",
        goal: "Your target"
      },
      ui2: {
        file: "rate-con-50917.pdf",
        meta: "Uploaded · 2 pages",
        or: "or",
        ask: "Is this load worth it?"
      },
      ui3: {
        lights: ["Yes", "Negotiate", "No"],
        title: "Negotiate before you sign",
        pays: "It pays",
        mid: "a mile and your target is",
        ask: "Ask for",
        end: "to get there."
      }
    },
    academies: {
      tag: "Trucky Academy",
      title: "Run a dispatcher academy?",
      text: "Teach with Trucky in your classes, at no cost to your academy. Your students practice with real loads and contracts, and start with 1 month free.",
      cta: "Bring Trucky to my academy"
    },
    pricing: {
      title: "Pricing",
      subtitle: "One plan per dispatcher, based on how many trucks you run.",
      monthly: "Monthly",
      annual: "Annual",
      save: "Save 40%",
      per: "/ month",
      billed_monthly: "Billed monthly",
      billed_annual: "Billed annually:",
      popular: "Most popular",
      plans: [
        {
          name: "Starter",
          trucks: "1 to 4 trucks",
          desc: "For dispatchers starting out or running a small fleet.",
          monthly: "$29",
          annual: "$17",
          annual_total: "$204",
          gift: "",
          cta: "Start your 30-day free trial",
          list_title: "Includes",
          bullets: [
            "An AI co-pilot for every company",
            "Rate confirmation checker",
            "Cost-per-mile calculator",
            "Load records by truck and by company",
            "English and Spanish"
          ],
          highlight: false
        },
        {
          name: "Growth",
          trucks: "5 to 10 trucks",
          desc: "For experienced dispatchers running several companies.",
          monthly: "$99",
          annual: "$59",
          annual_total: "$708",
          gift: "Your first month is free",
          cta: "Subscribe",
          list_title: "Everything in Starter, for up to 10 trucks",
          bullets: [
            "An AI co-pilot for every company",
            "Rate confirmation checker",
            "Cost-per-mile calculator",
            "Load records by truck and by company",
            "English and Spanish"
          ],
          highlight: true
        }
      ],
      note: "Prices in US dollars (USD)."
    },
    faq: {
      tag: "FAQ",
      title: "Still have questions?",
      subtitle: "If it’s not here, message us on WhatsApp.",
      items: [
        {
          q: "What documents can I check?",
          a: "Rate confirmations as a PDF, photo or screenshot."
        },
        {
          q: "Does it work if I’m a new dispatcher?",
          a: "Yes. Trucky gives you a ready-made system from your first carrier, no spreadsheet to build."
        },
        {
          q: "Does it connect to my TMS?",
          a: "Today Trucky works on its own. We add integrations based on what dispatchers ask for."
        },
        {
          q: "Is it available in Spanish?",
          a: "Yes. The whole platform works in English and Spanish."
        },
        {
          q: "What happens to my data?",
          a: "Your data is yours. We’ll walk you through how we protect it in the demo."
        },
        {
          q: "Can I cancel anytime?",
          a: "Yes, no contracts."
        },
        {
          q: "How do I book a demo?",
          a: "Use the ‘Request Demo’ button or WhatsApp. Complete the form to receive the access link by email."
        }
      ]
    },
    cta: {
      eyebrow: "Request a demo",
      title: "Try it with one of your own loads.",
      subtitle: "Receive the access link by email and explore Trucky at your own pace.",
      primary: "Request Demo",
      mail_count: "1 of 24",
      mail_subject: "Here is the demo you requested!",
      mail_folder: "Inbox",
      mail_to: "to me",
      mail_time: "10:24 AM (1 minute ago)",
      mail_days: "Demo · 30 days",
      mail_status: "Your access is active",
      mail_title: "Your demo is ready.",
      mail_text: "Thank you for your interest in Trucky. Your next step is to explore the tools for your transportation operation.",
      mail_cta: "Open my demo",
      mail_note: "Sign in with your Google account ·"
    },
    footer: {
      tagline: "Your road co-pilot. Less paperwork, more miles rolling.",
      product: "Product",
      product_links: [
        { label: "Product", href: "#solution" },
        { label: "How it works", href: "#how" },
        { label: "Pricing", href: "#pricing" },
      ],
      company: "Company",
      company_links: [
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
      ],
      legal: "Legal",
      legal_links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
      ],
      copyright: "© 2026 Trucky. All rights reserved.",
    },
    modal: {
      title: "Book your demo",
      sub: "Choose the way you prefer.",
      tab_form: "Form",
      tab_wa: "WhatsApp",
      tab_cal: "Calendar",
      field_name: "Name",
      field_email: "Email",
      field_phone: "Phone / WhatsApp",
      field_company: "Company (optional)",
      field_msg: "What do you want to see in the demo?",
      submit: "Send request",
      wa_submit: "Open WhatsApp",
      cal_desc: "Book a 30-minute slot on our calendar.",
      close: "Close",
    },
  },
} as const;

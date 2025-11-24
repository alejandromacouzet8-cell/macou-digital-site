import Image from "next/image";

type LogoItem = {
  name: string;
  src: string;
};

type LogoGridProps = {
  items: LogoItem[];
  className?: string;
};

function LogoGrid({ items, className = "" }: LogoGridProps) {
  return (
    <div
      className={`grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 ${className}`}
    >
      {items.map((item) => (
        <div
          key={item.name}
          className="flex items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/55 px-4 py-4"
        >
          <div className="relative h-16 md:h-20 lg:h-24 w-32 md:w-40 lg:w-48">
            <Image
              src={item.src}
              alt={item.name}
              fill
              className="object-contain"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  // CAMBIA ESTE NÚMERO POR TU WHATSAPP EN FORMATO INTERNACIONAL
  const whatsappNumber = "52155XXXXXXXX";
  const whatsappBase = `https://wa.me/${whatsappNumber}`;

  const whatsappGeneral = `${whatsappBase}?text=${encodeURIComponent(
    "Hola, vengo de la web de Macou Digital y quiero saber cómo pueden ayudar a mi marca con los envíos."
  )}`;

  const whatsappDemo = `${whatsappBase}?text=${encodeURIComponent(
    "Hola, quiero agendar una demo para mi marca. Hacemos aproximadamente ___ envíos al mes. Nuestra tienda es ___."
  )}`;

  // Paqueterías
  const carriers: LogoItem[] = [
    { name: "FedEx", src: "/logos/fedex.png" },
    { name: "99minutos", src: "/logos/99minutos.png" },
    { name: "UPS", src: "/logos/ups.png" },
    { name: "Grupo AMPM", src: "/logos/grupoampm.png" },
    { name: "J&T Express", src: "/logos/jtexpress.png" },
    { name: "Paquetexpress", src: "/logos/paqueteexpress.png" },
  ];

  // Marketplaces
  const marketplaces: LogoItem[] = [
    { name: "Shein", src: "/logos/shein.png" },
    { name: "Mercado Libre", src: "/logos/mercadolibre.png" },
    { name: "Walmart", src: "/logos/walmart.png" },
    { name: "Aliexpress", src: "/logos/aliexpress.png" },
    { name: "Amazon", src: "/logos/amazon.png" },
    { name: "Sears", src: "/logos/sears.png" },
    { name: "Sanborns", src: "/logos/sanborns.png" },
  ];

  // Tiendas en línea
  const stores: LogoItem[] = [
    { name: "Shopify", src: "/logos/shopify.png" },
    { name: "WooCommerce", src: "/logos/woocommerce.png" },
    { name: "Tiendanube", src: "/logos/tiendanube.png" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* Fondo */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 -left-10 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute top-40 -right-20 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col px-4 py-4 md:py-6 space-y-10 md:space-y-14">
        {/* NAVBAR */}
       <header className="mt-4 rounded-full border border-slate-800/60 bg-slate-950/80 px-4 py-3 md:px-6 md:py-4 flex items-center justify-between gap-4 backdrop-blur-xl">
  {/* Logo  Digital grande y centrado */}
  <div className="flex items-center gap-3 md:gap-4">
    <div className="relative h-12
     w-44 md:h-16 md:w-64">
      <Image
        src="/logos/macou.png"
        alt="Macou Digital"
        fill
        className="object-contain"
        priority
      />
    </div>

    <div className="hidden sm:flex flex-col leading-tight">
      <p className="text-sm md:text-base font-semibold tracking-wide text-slate-50">
        
      </p>
      <p className="text-[11px] md:text-[12px] text-slate-400">
        
      </p>
    </div>
  </div>

  {/* Links del menú */}
  <nav className="hidden lg:flex items-center gap-6 text-xs md:text-sm text-slate-300">
    <a
      href="#servicios"
      className="hover:text-slate-50 whitespace-nowrap transition-colors"
    >
      Qué hacemos
    </a>
    <a
      href="#ideal"
      className="hover:text-slate-50 whitespace-nowrap transition-colors"
    >
      ¿Es para tu marca?
    </a>
    <a
      href="#integraciones"
      className="hover:text-slate-50 whitespace-nowrap transition-colors"
    >
      Integraciones
    </a>
    <a
      href="#diferenciales"
      className="hover:text-slate-50 whitespace-nowrap transition-colors"
    >
      Diferenciales
    </a>
  </nav>

  {/* Botones de acción */}
  <div className="flex items-center gap-2 md:gap-3">
    <a
      href={whatsappDemo}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:inline-flex items-center justify-center rounded-full border border-sky-500/70 bg-slate-900/60 px-4 py-2 text-xs md:text-sm font-medium text-sky-100 hover:bg-sky-500/15 hover:border-sky-400 transition-colors"
    >
      DEMO
    </a>
    <a
      href={whatsappGeneral}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-4 md:px-6 py-2 md:py-2.5 text-xs md:text-sm font-semibold text-slate-950 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/30 whitespace-nowrap"
    >
      CONTACTAR
    </a>
  </div>
</header>
        {/* HERO */}
        <section className="grid gap-10 md:grid-cols-[3fr,2.6fr] md:items-center">
          <div className="space-y-6">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-sky-400 uppercase">
              Partner oficial de T1 Envíos
            </p>

            <h1 className="text-3xl md:text-5xl font-semibold leading-tight tracking-tight">
              Escalamos la logística de tu ecommerce
              <span className="block bg-gradient-to-r from-sky-400 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
                como si fuera nuestra propia marca.
              </span>
            </h1>

            <p className="text-sm md:text-base text-slate-300 max-w-xl">
              Macou Digital se dedica a traer marcas al ecosistema T1,
              optimizar sus envíos y acompañarlas día a día. No vendemos “solo una
              tarifa”: nos volvemos el equipo de logística que te gustaría tener
              in-house.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-3 text-xs md:text-sm">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3 backdrop-blur">
                <p className="text-[11px] uppercase tracking-wide text-slate-400">
                  Guías gestionadas
                </p>
                <p className="text-lg md:text-2xl font-semibold text-slate-50">
                  +30,000
                </p>
                <p className="text-[11px] text-slate-500">
                  A traves de Macou Digital
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3 backdrop-blur">
                <p className="text-[11px] uppercase tracking-wide text-slate-400">
                  Ventas
                </p>
                <p className="text-lg md:text-2xl font-semibold text-emerald-300">
                  +$7M MXN
                </p>
                <p className="text-[11px] text-slate-500">En guías procesadas</p>
              </div>

              <div className="col-span-2 md:col-span-1 rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3 backdrop-blur">
                <p className="text-[11px] uppercase tracking-wide text-slate-400">
                  Partner T1
                </p>
                <p className="text-sm font-semibold text-slate-50">
                  Primer partner oficial de T1
                </p>
                <p className="text-[11px] text-slate-500">
                  Somos T1 Experts
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors shadow-lg shadow-sky-500/40"
              >
                👉 Agendar demo 
              </a>
              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-700 bg-slate-900/60 px-6 py-3 text-sm font-medium text-slate-200 hover:border-slate-500 transition-colors"
              >
                Hablar ahora con un asesor
              </a>
            </div>
          </div>

          {/* Tarjeta carriers */}
          <div className="relative">
            <div className="absolute -top-6 -right-4 h-20 w-20 rounded-full bg-sky-500/40 blur-3xl" />
            <div className="absolute -bottom-8 -left-6 h-24 w-24 rounded-full bg-emerald-400/30 blur-3xl" />

            <div className="relative rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-sky-500/20 backdrop-blur-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[12px] md:text-sm font-semibold text-slate-100">
                    Paqueterias 
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Todas tus paqueterías integradas en un solo panel.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] font-medium text-emerald-300 border border-emerald-400/30 text-right">
                  Tarifas top a nivel nacional
                  <br />
                  <span className="text-[10px] text-emerald-200/80">
                    respaldadas por T1 · Grupo Carso
                  </span>
                </span>
              </div>

              <LogoGrid items={carriers} className="mb-4" />

              <div className="mt-2 grid grid-cols-2 gap-3 text-[11px]">
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2">
                  <p className="text-slate-400">Cobertura</p>
                  <p className="text-sm font-semibold text-slate-50">
                    Nacional e Internacional
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2">
                  <p className="text-slate-400">Negociación</p>
                  <p className="text-sm font-semibold text-emerald-300">
                    Directo con T1
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[10px] text-slate-500">
                Trabajamos con paqueterías líderes como FedEx, UPS, Paquetexpress,
                99minutos, Grupo AMPM y J&T Express, centralizadas dentro del
                ecosistema T1.
              </p>
            </div>
          </div>
        </section>

        {/* QUÉ HACEMOS */}
        <section id="servicios" className="space-y-6 border-t border-slate-800 pt-10">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold">
              Qué hacemos como Partner T1 para tu marca
            </h2>
            <p className="text-sm md:text-base text-slate-400 max-w-3xl">
              Todo lo que necesitas para entrar a T1, operar tus envíos día a día
              y seguir optimizando conforme tu marca crece.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 shadow-sm shadow-sky-500/20">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-400 mb-1">
                01 · Entramos al ecosistema
              </p>
              <h3 className="text-sm font-semibold text-slate-50 mb-3">
                Traemos y activamos tu marca en T1
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-300">
                <li>• Traemos clientes nuevos al ecosistema T1.</li>
                <li>• Damos demos completas de la plataforma T1.</li>
                <li>• Gestionamos altas y creación de cuentas en T1.</li>
                <li>• Ofrecemos tarifas preferenciales de T1 a marcas.</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 shadow-sm shadow-emerald-500/20">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300 mb-1">
                02 · Operación diaria
              </p>
              <h3 className="text-sm font-semibold text-slate-50 mb-3">
                Acompañamos toda tu operación de envíos
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-300">
                <li>• Acompañamos todo el onboarding de envíos.</li>
                <li>• Seguimiento diario para cualquier tema operativo.</li>
                <li>• Resolución de dudas y soporte directo para clientes T1.</li>
                <li>• Coordinación con el equipo T1 para casos especiales.</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 shadow-sm shadow-violet-500/20">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-300 mb-1">
                03 · Optimización y métricas
              </p>
              <h3 className="text-sm font-semibold text-slate-50 mb-3">
                Optimización continua de costos y rutas
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-300">
                <li>• Optimización de costos de envíos según volumen y zonas.</li>
                <li>• Revisión de métricas y oportunidades de ahorro.</li>
                <li>• Integraciones con Shopify, Woo, Amazon y más.</li>
                <li>• Ajustes conforme vas escalando tu volumen.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CLIENTE IDEAL */}
        <section id="ideal" className="space-y-6 border-t border-slate-800 pt-10">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold">
              ¿Es Macou Digital para tu marca?
            </h2>
            <p className="text-sm md:text-base text-slate-400 max-w-3xl">
              Si vendes productos físicos, dependes de paquetería y estás en modo
              crecimiento, probablemente sí. Este es el perfil de las marcas con
              las que mejor trabajamos.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-400 mb-2">
                Categorías ideales
              </p>
              <ul className="space-y-1.5 text-sm text-slate-300">
                <li>• Skincare y belleza</li>
                <li>• Moda y ropa</li>
                <li>• Joyería y accesorios</li>
                <li>• Suplementos y cosméticos</li>
                <li>• Gadgets y electrónica ligera</li>
                <li>• Accesorios de lifestyle</li>
                <li>• Marcas D2C en crecimiento</li>
              </ul>
              <div className="mt-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 px-4 py-3 text-xs text-slate-200">
                Volumen ideal:{" "}
                <span className="font-semibold">de 10 a 20,000 envíos al mes</span>{" "}
                (desde emprendimientos serios hasta marcas consolidadas).
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300 mb-2">
                Dónde venden
              </p>
              <div className="space-y-3 text-sm text-slate-300">
                <div>
                  <p className="text-[11px] font-semibold text-slate-400 uppercase mb-1">
                    Marketplaces
                  </p>
                  <p>
                    Shein, Mercado Libre, Walmart, Aliexpress, Amazon, Sears,
                    Sanborns.
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-400 uppercase mb-1">
                    Tiendas en línea
                  </p>
                  <p>
                    Shopify, WooCommerce, Tiendanube y próximas integraciones con
                    Wix, Prestashop, VTEX, Magento, etc.
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-400 uppercase mb-1">
                    Región
                  </p>
                  <p>
                    Principalmente México, con expansión posible hacia EE.UU. y
                    LATAM.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-violet-300 mb-2">
                Cómo operan
              </p>
              <ul className="space-y-1.5 text-sm text-slate-300">
                <li>• Equipos que buscan tarifas competitivas sin perder soporte.</li>
                <li>• Negocios que quieren integrar envíos rápido y sin complicaciones.</li>
                <li>• Marcas que valoran seguimiento diario y optimización continua.</li>
                <li>• Fundadores que quieren ver métricas claras de su logística.</li>
              </ul>
              <div className="mt-4 text-xs text-slate-400">
                Si te reconoces en este perfil, es muy probable que trabajar juntos
                tenga impacto directo en tu margen y en la experiencia de tus clientes.
              </div>
            </div>
          </div>
        </section>

        {/* INTEGRACIONES */}
        <section
          id="integraciones"
          className="space-y-6 border-t border-slate-800 pt-10"
        >
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold">
              Integraciones con los canales donde ya vendes
            </h2>
            <p className="text-sm md:text-base text-slate-400 max-w-3xl">
              Conectamos tu logística T1 con los principales marketplaces y
              plataformas de ecommerce para que todo tu flujo de envíos viva en un
              solo lugar.
            </p>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-5 md:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Marketplaces
            </p>
            <LogoGrid items={marketplaces} />
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-5 md:p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Tiendas en línea
            </p>
            <LogoGrid items={stores} className="md:grid-cols-3" />
          </div>
        </section>

        {/* DIFERENCIALES */}
        <section id="diferenciales" className="space-y-6 border-t border-slate-800 pt-10">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-semibold">
              Lo que hace a Macou distinto (y mejor)
            </h2>
            <p className="text-sm md:text-base text-slate-400 max-w-3xl">
              Versión directa: hacemos lo que otros prometen en una presentación,
              pero en la práctica, en tu operación diaria de envíos.
            </p>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-950 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-950 to-transparent" />

            <div className="flex gap-4 overflow-x-auto pb-3 pt-1 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900/40">
              {[
                "Respuesta inmediata y soporte real (no bots, no tickets eternos).",
                "Negociación directa con T1 para conseguir mejores tarifas.",
                "Acompañamiento completo en onboarding + operación diaria.",
                "Experiencia manejando marcas con alto volumen de envíos.",
                "Seguimiento personalizado para cualquier incidencia, todos los días.",
                "Integraciones rápidas y asistencia técnica sin complicaciones.",
                "Optimización continua de costos y rutas a medida que creces.",
              ].map((item, idx) => (
                <div
                  key={item}
                  className="snap-center min-w-[260px] md:min-w-[300px] rounded-3xl border border-slate-800 bg-slate-900/70 px-4 py-4 text-sm text-slate-200 shadow-sm shadow-sky-500/10"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-sky-400 mb-2">
                    Diferencial {idx + 1}
                  </p>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section id="cta" className="border-t border-slate-800 pt-10 pb-8">
          <div className="relative overflow-hidden rounded-3xl border border-sky-500/30 bg-gradient-to-r from-sky-500/20 via-slate-900 to-emerald-400/15 px-6 py-8 md:px-10 md:py-10">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-400/30 blur-3xl" />
            <div className="absolute -left-16 bottom-0 h-40 w-40 rounded-full bg-emerald-300/25 blur-3xl" />

            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3 max-w-xl">
                <h2 className="text-2xl md:text-3xl font-semibold">
                  ¿Listo para dejar de pelearte con la logística?
                </h2>
                <p className="text-sm md:text-base text-slate-100">
                  Escríbenos por WhatsApp, cuéntanos cuántos envíos haces al mes y en
                  qué plataformas vendes. Te guiamos paso a paso para integrar T1,
                  optimizar tus costos y tener un partner que sí te contesta todos los
                  días.
                </p>
              </div>

              <div className="flex flex-col gap-3 min-w-[230px]">
                <a
                  href={whatsappGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-400/40 text-center"
                >
                  👉 Escribir por WhatsApp
                </a>
                <a
                  href={whatsappDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-100/60 bg-slate-900/60 px-6 py-3 text-sm font-medium text-slate-50 hover:bg-slate-900 transition-colors text-center"
                >
                  📅 Agendar demo (por WhatsApp)
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-900 pt-4 pb-2 text-[11px] text-slate-500 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p>
            © {new Date().getFullYear()} Macou Digital · Partner oficial de T1 Envíos.
          </p>
          <p className="text-slate-600">
            Hecho para marcas que se toman en serio su logística.
          </p>
        </footer>
      </div>
    </main>
  );
}

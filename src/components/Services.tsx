import { services } from "../data/services";
import { ScrollReveal } from "./ScrollReveal";

export function Services() {
  return (
    <section id="services" className="pt-14 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14">
      <ScrollReveal>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-center font-extrabold text-gray-900 leading-tight uppercase mb-10 sm:mb-12 px-4 tracking-wide">
          SERVICIOS
        </h2>
      </ScrollReveal>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="services grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon;
            const numberLabel = String(index + 1).padStart(2, "0");

            return (
              <ScrollReveal key={service.title} delayMs={index * 100} className="w-full">
                {/* Vista móvil (< 768px): tarjeta estática alineada a la izquierda */}
                <article className="md:hidden relative overflow-hidden w-full max-w-[325px] mx-auto h-auto min-h-[345px] bg-white border border-slate-100 rounded-xl px-7 pt-7 pb-9 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex flex-col items-start text-left">
                  <div
                    className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-end justify-start pl-6 pb-6 pointer-events-none select-none"
                    aria-hidden="true"
                  >
                    <span className="text-white font-semibold text-lg leading-none tracking-wide tabular-nums">
                      {numberLabel}
                    </span>
                  </div>

                  <div className="mb-5">
                    <Icon
                      className="h-11 w-11 text-blue-600"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-slate-900 font-bold text-xl leading-snug mb-3 text-left">
                    {service.title}
                  </h3>

                  <div className="space-y-2.5 text-slate-500 text-sm leading-relaxed text-left">
                    {service.mobileDesc.split("\n\n").map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>

                {/* Vista escritorio (md+): expansión fluida del círculo azul y contenido blanco de alto contraste */}
                <div className="hidden md:block w-full max-w-[310px] mx-auto lg:max-w-none">
                  <article
                    tabIndex={0}
                    onMouseLeave={(event) => {
                      if (document.activeElement === event.currentTarget) {
                        event.currentTarget.blur();
                      }
                    }}
                    aria-label={`${service.title}: ${service.desc.replace(/\n\n/g, " ")}`}
                    className="service-desktop-card group relative overflow-hidden h-[335px] bg-white border border-slate-100 rounded-xl p-6 sm:p-7 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex flex-col items-center justify-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    {/* Círculo azul degradado que se expande en GPU hasta cubrir toda la tarjeta */}
                    <div
                      className="service-corner-fill absolute -top-6 -right-6 z-10 w-24 h-24 rounded-full bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 pointer-events-none select-none"
                      aria-hidden="true"
                    />

                    {/* Número de servicio independiente que se transforma suavemente en badge superior derecho */}
                    <div
                      className="service-corner-number absolute top-[26px] right-[16px] z-30 inline-flex items-center justify-center px-2.5 py-1 pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      <span className="service-corner-pill-bg absolute inset-0 rounded-full bg-white/15 border border-white/25" />
                      <span className="relative text-white font-semibold text-lg leading-none tracking-wide tabular-nums">
                        {numberLabel}
                      </span>
                    </div>

                    {/* Estado en reposo: icono y título centrados */}
                    <div className="service-front-content relative z-0 flex flex-col items-center justify-center text-center">
                      <div className="mb-5">
                        <Icon
                          className="h-12 w-12 text-blue-600"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="text-slate-900 font-bold text-lg xl:text-xl leading-snug">
                        {service.title}
                      </h3>
                    </div>

                    {/* Estado expandido: contenido blanco de alto contraste sobre el degradado azul */}
                    <div className="service-detail-content pointer-events-none absolute inset-0 z-20 flex flex-col justify-start items-start text-left p-5 xl:p-6">
                      <h4 className="min-h-[42px] flex items-center pr-14 text-white font-semibold text-sm xl:text-[15px] leading-snug mb-2">
                        {service.title}
                      </h4>
                      <div className="space-y-2 xl:space-y-2.5 text-blue-50 font-normal text-sm xl:text-[14.5px] leading-snug xl:leading-relaxed">
                        {service.desc.split("\n\n").map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

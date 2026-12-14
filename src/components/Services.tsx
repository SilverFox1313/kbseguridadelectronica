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

                {/* Vista escritorio (md+): tarjeta vertical con flip en hover */}
                <div className="hidden md:block flip-card-group flip-card-perspective w-full max-w-[310px] mx-auto lg:max-w-none h-[335px]">
                  <div
                    tabIndex={0}
                    aria-label={`${service.title}: ${service.desc.replace(/\n\n/g, " ")}`}
                    className="flip-card-inner rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    {/* Cara frontal */}
                    <article className="flip-card-face overflow-hidden bg-white border border-slate-100 rounded-xl p-6 sm:p-7 shadow-[0_10px_30px_rgba(0,0,0,0.06)] flex flex-col items-center justify-center text-center">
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
                          className="h-12 w-12 text-blue-600"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="text-slate-900 font-bold text-lg xl:text-xl leading-snug">
                        {service.title}
                      </h3>
                    </article>

                    {/* Cara trasera */}
                    <article className="flip-card-face flip-card-back overflow-hidden bg-white border border-blue-100 rounded-xl p-5 xl:p-6 shadow-[0_14px_34px_rgba(30,58,138,0.14)] flex flex-col justify-start items-start text-left">
                      <div className="space-y-2.5 xl:space-y-3 text-slate-600 text-[13.5px] xl:text-[14.5px] leading-snug xl:leading-relaxed">
                        {service.desc.split("\n\n").map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </article>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

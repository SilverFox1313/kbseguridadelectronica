import { services } from "../data/services";

export function Services() {
  return (
    <section id="services">
      <h2 className="text-3xl text-center font-black text-gray-900 leading-tight uppercase italic my-8 tracking-wider">
        SERVICIOS
      </h2>
      <div className="max-w-[1100px] mx-auto">
        <div className="services grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 gap-8 sm:px-0 px-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="relative group bg-white border-2 border-gray-900 rounded-xl p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-sm mx-4 sm:mx-0"
              >
                <div className="absolute -top-3 -right-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded border-2 border-gray-900 uppercase tracking-tighter shadow-sm">
                  Nuevo
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 border-2 border-gray-900 rounded-lg bg-orange-400 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:bg-orange-300 transition-colors">
                    <Icon className="h-7 w-7 text-gray-900" strokeWidth={2.2} aria-hidden="true" />
                  </div>

                  <div className="flex flex-col">
                    <h3 className="sm:text-sm text-xl font-black text-gray-900 leading-tight mb-1 sm:mt-2 mt-0 uppercase italic">
                      {service.title}
                    </h3>
                    <div className="h-1 w-12 bg-orange-500 mb-3 group-hover:w-full transition-all duration-500" />
                  </div>
                </div>

                <p className="mt-4 text-gray-700 sm:text-sm text-lg font-medium leading-snug">
                  {service.desc}
                </p>

                <div className="mt-6 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                    Disponible ahora
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

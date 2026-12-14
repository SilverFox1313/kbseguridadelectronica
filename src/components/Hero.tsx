import { FaInstagram, FaWhatsapp } from "react-icons/fa6";

export function Hero() {
  return (
    <section
      className="w-full bg-gradient-to-r from-indigo-800 via-blue-700 to-blue-600 text-white pt-5 pb-6 sm:pt-6 sm:pb-8 md:pt-5 md:pb-12 lg:pt-6 lg:pb-14"
      id="home"
    >
      <div className="max-w-[1100px] mx-auto sm:flex sm:items-center sm:px-0 px-4 sm:gap-16">
        <div className="sm:w-3/5 w-full">
          <h1 className="hero-stagger-title font-display flex items-center gap-3 sm:gap-3.5 md:gap-4 lg:gap-5 w-full mb-5">
            <span className="shrink-0 text-[clamp(3rem,15.2vw,4.65rem)] sm:text-[3.25rem] md:text-[4rem] lg:text-[4.85rem] font-black leading-[0.86] tracking-[0.04em] py-[0.04em] bg-gradient-to-br from-amber-300 via-orange-500 to-orange-600 bg-clip-text text-transparent">
              KB
            </span>{" "}
            <span className="flex flex-col justify-center min-w-0 text-[clamp(1.1rem,5.55vw,1.7rem)] sm:text-[1.15rem] md:text-[1.45rem] lg:text-[1.75rem] font-bold leading-[1.12] tracking-[0.25em] -mr-[0.25em] text-white">
              <span>Seguridad</span>{" "}
              <span>Electrónica</span>
            </span>
          </h1>
          <p className="hero-stagger-copy text-base sm:text-lg mb-6">
            Ofrecemos instalación y mantenimiento de cercos eléctricos de alta calidad para proteger
            hogares, empresas y propiedades. Usamos tecnología avanzada y contamos con un equipo
            técnico especializado para garantizar tu seguridad.
          </p>
          <div className="hero-stagger-actions flex flex-wrap gap-3">
            <a
              href="https://wa.me/18098501333"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center gap-2 bg-gradient-to-r from-green-700 via-green-600 to-green-400 rounded-md text-white font-bold py-2 px-4 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] hover:shadow-[0_6px_22px_rgba(16,185,129,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <FaWhatsapp
                className="whatsapp-icon-pulse h-6 w-6 shrink-0 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://www.instagram.com/kbseguridadelectronica?utm_source=qr&igsh=Y2JuaTl4c3p0dWt6"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold px-3 py-2 rounded-md shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] hover:shadow-[0_6px_22px_rgba(249,115,22,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600"
            >
              <span
                aria-hidden="true"
                className="cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <FaInstagram
                className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>+25k seguidores</span>
            </a>
          </div>
        </div>
        <div className="hero-stagger-video sm:w-2/5 w-full flex justify-end sm:mt-0 mt-8">
          <video
            src="/img/vid9.mp4"
            controls
            preload="metadata"
            playsInline
            className="w-full max-w-md shadow-[0_8px_30px_rgba(255,115,0,0.7)] rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}

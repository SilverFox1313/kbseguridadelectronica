import { FaInstagram, FaWhatsapp } from "react-icons/fa6";

export function Hero() {
  return (
    <section
      className="w-full bg-gradient-to-r from-indigo-800 via-blue-700 to-blue-600 text-white py-6 sm:py-8 md:py-12 lg:py-16"
      id="home"
    >
      <div className="max-w-[1100px] mx-auto sm:flex sm:items-center sm:px-0 px-4 sm:gap-16">
        <div className="sm:w-3/5 w-full">
          <h1 className="text-5xl tracking-wider">
            <span className="bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300 bg-clip-text text-transparent font-bold">
              KB
            </span>{" "}
            Seguridad Electrónica
          </h1>
          <p className="text-lg text-gray-200 my-4">
            Ofrecemos instalación y mantenimiento de cercos eléctricos de alta calidad para proteger
            hogares, empresas y propiedades. Usamos tecnología avanzada y contamos con un equipo
            técnico especializado para garantizar tu seguridad.
          </p>
          <div className="flex gap-3">
            <a
              href="https://wa.me/18098501333"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-700 via-green-600 to-green-400 rounded-md text-white font-bold py-2 px-4 hover:scale-105 transition-transform duration-200 hover:shadow-[0_4px_20px_rgba(16,185,129,0.7)]"
            >
              <FaWhatsapp className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://www.instagram.com/kbseguridadelectronica?utm_source=qr&igsh=Y2JuaTl4c3p0dWt6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold px-3 py-2 rounded-md shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-[0_4px_20px_rgba(255,115,0,0.7)]"
            >
              <FaInstagram className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>+25k seguidores</span>
            </a>
          </div>
        </div>
        <div className="sm:w-2/5 w-full flex justify-end sm:mt-0 mt-8">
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

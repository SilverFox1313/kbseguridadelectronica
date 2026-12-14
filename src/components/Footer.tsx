import { Mail, MapPin, Phone } from "lucide-react";
import { socialLinks } from "../data/social";
import { ScrollReveal } from "./ScrollReveal";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="footer-mobile-clearance bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 pt-8 pb-32 md:py-8 text-white"
      id="contact"
    >
      <div className="max-w-[1100px] mx-auto sm:px-0 px-4 sm:flex sm:gap-12 md:gap-16 lg:gap-32">
        <ScrollReveal threshold={0.1}>
          <div>
            <span className="font-bold text-center sm:text-left block bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent">
              Redes Sociales
            </span>
            <div>
              <ul className="flex gap-3 justify-center sm:justify-start mt-2.5">
                {socialLinks.map(({ name, icon: Icon, bgClass, link }) => (
                  <li key={link}>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visitar ${name} de KB Seguridad Electrónica`}
                      className={`group footer-interactive inline-flex h-11 w-11 items-center justify-center rounded-xl text-white opacity-95 shadow-sm ring-1 ring-white/10 hover:opacity-100 hover:-translate-y-1 hover:ring-orange-300/50 hover:shadow-[0_10px_20px_-6px_rgba(0,0,0,0.45)] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 ${bgClass}`}
                    >
                      <Icon
                        className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="flex items-center justify-center sm:justify-start mt-2.5">
              <a
                href="mailto:kbseguridadelectronica@gmail.com"
                className="group footer-interactive inline-flex max-w-full items-center gap-2 text-[15px] sm:text-lg break-all sm:break-normal rounded-lg border border-transparent px-2 py-1 -mx-2 text-gray-100 opacity-95 hover:opacity-100 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] hover:text-orange-300 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <Mail
                  className="h-5 w-5 shrink-0 text-orange-400 transition-[transform,color] duration-200 group-hover:scale-110 group-hover:text-orange-300"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>kbseguridadelectronica@gmail.com</span>
              </a>
            </p>
            <p className="flex items-center justify-center sm:justify-start mt-1">
              <a
                href="tel:+18092226014"
                className="group footer-interactive inline-flex items-center gap-2 text-lg rounded-lg border border-transparent px-2 py-1 -mx-2 text-gray-100 opacity-95 hover:opacity-100 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] hover:text-orange-300 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <Phone
                  className="h-5 w-5 shrink-0 text-orange-400 transition-[transform,color] duration-200 group-hover:scale-110 group-hover:text-orange-300"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>809-222-6014</span>
              </a>
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120} threshold={0.1} className="sm:mt-0 mt-4">
          <div>
            <span className="font-bold text-center sm:text-left block bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent">
              Ubicación
            </span>
            <p className="group footer-interactive flex items-start justify-center sm:justify-start gap-2 rounded-lg border border-transparent px-2 py-1.5 -mx-2 text-center text-sm text-gray-200 opacity-95 sm:text-left mt-1.5 hover:opacity-100 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] hover:text-white">
              <MapPin
                className="h-4 w-4 shrink-0 text-orange-400 mt-0.5 transition-[transform,color] duration-200 group-hover:scale-110 group-hover:text-orange-300"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>
                Santo Domingo Oeste, Manoguayabo, Hato Nuevo, Distrito Nacional, República
                Dominicana 11003
              </span>
            </p>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal
        delayMs={160}
        threshold={0.05}
        className="mt-6 max-w-[1100px] mx-auto px-4 sm:px-0"
      >
        <p className="border-t border-white/10 pt-5 text-center sm:text-left block text-xs text-gray-300 transition-colors duration-200 hover:text-gray-200">
          &copy; {currentYear} KB Seguridad Electrónica | Todos los derechos reservados.
        </p>
      </ScrollReveal>
    </footer>
  );
}

import { socialLinks } from "../data/social";

export function Footer() {
  return (
    <footer
      className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-6 pb-24 md:pb-6 text-white"
      id="contact"
    >
      <div className="max-w-[1100px] mx-auto sm:px-0 px-4 sm:flex gap-40">
        <div>
          <span className="font-bold text-center sm:text-left block bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent">
            Redes Sociales
          </span>
          <div>
            <ul className="flex gap-3 justify-center sm:justify-start mt-2">
              {socialLinks.map(({ img, link }) => (
                <li key={link}>
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    <img
                      src={img}
                      alt="social icon"
                      className="w-12 h-12 hover:scale-110 transition-transform"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-center sm:text-left text-lg mt-1">
            📩 kbseguridadelectronica@gmail.com
          </p>
          <p className="text-center sm:text-left text-lg mt-1">☎️ 809-222-6014</p>
        </div>

        <div className="sm:mt-0 mt-3">
          <span className="font-bold text-center sm:text-left block bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent">
            Ubicación
          </span>
          <p className="text-center text-sm sm:text-left block mt-2">
            Santo Domingo Oeste, Manoguallabo., Hato Nuevo, Distrito Nacional, República Dominicana
            11003
          </p>
        </div>
      </div>

      <div className="mt-6 max-w-[1100px] mx-auto">
        <p className="text-center sm:text-left block text-xs text-gray-300">
          &copy; 2025 KB Seguridad Electrónica | Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

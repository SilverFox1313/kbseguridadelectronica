import { useState } from "react";
import { galleryItems } from "../data/gallery";
import { GalleryCarousel } from "./GalleryCarousel";
import { MediaModal } from "./MediaModal";
import { ScrollReveal } from "./ScrollReveal";

export function AboutUs() {
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  return (
    <section id="us" className="pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-center font-extrabold text-gray-900 leading-tight uppercase mb-10 sm:mb-12 px-4 tracking-wide">
          ¿QUIÉNES SOMOS?
        </h2>
      </ScrollReveal>
      <div className="max-w-[1100px] mx-auto sm:px-0 px-4">
        <div className="mb-4">
          <ScrollReveal delayMs={100}>
            <GalleryCarousel items={galleryItems} onOpenModal={setModalIndex} />
          </ScrollReveal>
          <MediaModal
            items={galleryItems}
            currentIndex={modalIndex}
            onClose={() => setModalIndex(null)}
            onNavigate={setModalIndex}
          />
          <ScrollReveal delayMs={160}>
            <div className="text-gray-700 space-y-2 text-lg font-sans italic leading-relaxed mt-4">
              <p className="border-l-4 border-orange-500 pl-3">
                Somos una empresa en República Dominicana dedicada a la seguridad electrónica.
                Protegemos hogares y negocios con sistemas confiables como alarmas, control de
                acceso, motores para portones y cercos eléctricos.
              </p>
              <p className="border-l-4 border-orange-500 pl-3">
                Ofrecemos mantenimiento preventivo y asesoría personalizada para que cada sistema
                funcione correctamente. Nuestro compromiso es brindar un servicio profesional,
                accesible y enfocado en su tranquilidad.
              </p>
              <p className="border-l-4 border-orange-500 pl-3">
                Contamos con reservas y atención vía WhatsApp para agendar citas de forma rápida. Si
                busca seguridad confiable para su hogar o negocio, estamos listos para ayudarle.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

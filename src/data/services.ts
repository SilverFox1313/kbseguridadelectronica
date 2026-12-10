import type { LucideIcon } from "lucide-react";
import { Cog, Smartphone, Wrench, Zap } from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const services: ServiceItem[] = [
  {
    icon: Zap,
    title: "Cercos Eléctricos",
    desc: "Protege tu propiedad con tecnología de disuasión activa. Nuestros cercos eléctricos ofrecen una barrera perimetral segura y confiable, diseñada para prevenir intrusiones antes de que ocurran. Instalamos sistemas con pulsos controlados, señalización visible y respaldo energético, garantizando protección continua sin comprometer la estética del entorno.",
  },
  {
    icon: Cog,
    title: "Motores Para Portones Corredizos",
    desc: "Automatiza tu acceso con comodidad y seguridad. Instalamos motores de alta calidad para portones corredizos, ideales para residencias, condominios y negocios. Nuestros sistemas incluyen control remoto, sensores de seguridad y opciones de apertura rápida, todo con instalación profesional y soporte técnico garantizado.",
  },
  {
    icon: Smartphone,
    title: "Alarmas Residenciales",
    desc: "Tu tranquilidad comienza en casa. Ofrecemos sistemas de alarma personalizados que detectan intrusiones, movimientos y aperturas no autorizadas. Integración con sensores de puerta, movimiento, sirenas y notificaciones móviles para que siempre estés informado, estés donde estés. Instalación rápida, configuración intuitiva y monitoreo opcional.",
  },
  {
    icon: Wrench,
    title: "Electricidad Residencial",
    desc: "Soluciones eléctricas seguras y eficientes para tu hogar. Realizamos instalaciones, mantenimientos y mejoras eléctricas con enfoque en calidad, cumplimiento normativo y estética. Desde iluminación LED hasta tableros eléctricos y tomas inteligentes, nuestro equipo garantiza funcionalidad, seguridad y ahorro energético.",
  },
];

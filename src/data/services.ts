import type { LucideIcon } from "lucide-react";
import { Cog, Smartphone, Wrench, Zap } from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  mobileDesc: string;
  desc: string;
}

export const services: ServiceItem[] = [
  {
    icon: Zap,
    title: "Cercos Eléctricos",
    mobileDesc:
      "Protege tu propiedad con tecnología de disuasión activa y una barrera perimetral confiable diseñada para prevenir intrusiones antes de que ocurran.\n\nInstalamos sistemas con pulsos controlados, señalización visible, respaldo energético y mantenimiento continuo sin comprometer la estética del entorno.",
    desc: "Protege tu propiedad con tecnología de disuasión activa y una barrera perimetral confiable contra intrusiones.\n\nInstalamos sistemas con pulsos controlados, señalización visible y respaldo energético continuo sin comprometer la estética.",
  },
  {
    icon: Cog,
    title: "Motores Para Portones Corredizos",
    mobileDesc:
      "Automatiza el acceso de residencias, condominios y negocios con motores de alto rendimiento diseñados para un uso diario cómodo y seguro.\n\nNuestros sistemas incluyen control remoto, sensores de seguridad y opciones de apertura rápida, con instalación profesional y soporte técnico garantizado.",
    desc: "Automatiza el acceso de residencias, condominios y negocios con motores de alto rendimiento para portones corredizos.\n\nIncluyen control remoto, sensores de seguridad y apertura rápida, con instalación profesional y soporte técnico garantizado.",
  },
  {
    icon: Smartphone,
    title: "Alarmas Residenciales",
    mobileDesc:
      "Sistemas de alarma personalizados que detectan intrusiones, movimientos y aperturas no autorizadas para brindar tranquilidad en tu hogar.\n\nIntegramos sensores de puerta, movimiento, sirenas y alertas móviles en tiempo real, con configuración intuitiva y monitoreo opcional estés donde estés.",
    desc: "Sistemas de alarma personalizados que detectan intrusiones, movimientos y aperturas no autorizadas en tu hogar.\n\nIntegramos sensores de puerta, sirenas y alertas móviles en tiempo real con configuración intuitiva y monitoreo opcional.",
  },
  {
    icon: Wrench,
    title: "Electricidad Residencial",
    mobileDesc:
      "Ejecutamos instalaciones, mantenimientos y mejoras eléctricas seguras y eficientes para tu hogar, cumpliendo siempre con la normativa vigente.\n\nTrabajamos desde iluminación LED y tableros eléctricos hasta tomas inteligentes, garantizando funcionalidad, estética cuidada y ahorro energético.",
    desc: "Ejecutamos instalaciones, mantenimientos y mejoras eléctricas seguras y eficientes cumpliendo la normativa vigente.\n\nTrabajamos iluminación LED, tableros eléctricos y tomas inteligentes con acabado estético, seguridad y ahorro energético.",
  },
];

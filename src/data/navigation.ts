import type { LucideIcon } from "lucide-react";
import { CircleHelp, Cog, Home, Phone } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  mobileLabel: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  {
    href: "#home",
    label: "Inicio",
    mobileLabel: "Inicio",
    icon: Home,
  },
  {
    href: "#services",
    label: "Servicios",
    mobileLabel: "Servicios",
    icon: Cog,
  },
  {
    href: "#us",
    label: "¿Quiénes somos?",
    mobileLabel: "Nosotros",
    icon: CircleHelp,
  },
  {
    href: "#contact",
    label: "Contacto",
    mobileLabel: "Contacto",
    icon: Phone,
  },
];

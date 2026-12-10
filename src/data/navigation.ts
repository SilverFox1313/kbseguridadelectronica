export interface NavItem {
  href: string;
  label: string;
  mobileLabel: string;
  icon: string;
}

export const navItems: NavItem[] = [
  {
    href: "#home",
    label: "Inicio",
    mobileLabel: "Inicio",
    icon: "/img/home.png",
  },
  {
    href: "#services",
    label: "Servicios",
    mobileLabel: "Servicios",
    icon: "/img/engine.png",
  },
  {
    href: "#us",
    label: "¿Quiénes somos?",
    mobileLabel: "Nosotros",
    icon: "/img/question.png",
  },
  {
    href: "#contact",
    label: "Contacto",
    mobileLabel: "Contacto",
    icon: "/img/contact.png",
  },
];

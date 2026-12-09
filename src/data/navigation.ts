export interface NavItem {
  href: string;
  label: string;
  icon: string;
}

export const navItems: NavItem[] = [
  {
    href: "#home",
    label: "Inicio",
    icon: "/img/home.png",
  },
  {
    href: "#services",
    label: "Servicios",
    icon: "/img/engine.png",
  },
  {
    href: "#us",
    label: "Quienes Somos?",
    icon: "/img/question.png",
  },
  {
    href: "#contact",
    label: "Contacto",
    icon: "/img/contact.png",
  },
];

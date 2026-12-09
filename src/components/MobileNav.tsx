import { navItems } from "../data/navigation";

interface MobileNavProps {
  activeHash: string;
  onSelect: (href: string) => void;
}

export function MobileNav({ activeHash, onSelect }: MobileNavProps) {
  return (
    <ul
      id="menu"
      className="grid grid-cols-4 md:flex md:gap-6 w-full md:w-auto items-center px-1 md:px-0 py-2 md:py-0"
    >
      {navItems.map((item) => {
        const isActive = item.href === activeHash;
        return (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={() => onSelect(item.href)}
              aria-current={isActive ? "page" : undefined}
              className={`mobile-nav-link flex flex-col md:flex-row items-center justify-center gap-0 md:gap-2 text-[10px] md:text-base font-semibold transition-colors duration-300 hover:text-orange-300${
                isActive ? " is-active" : ""
              }`}
            >
              <span className="mobile-nav-icon relative z-10 flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 md:h-auto md:w-auto md:rounded-none">
                <img src={item.icon} alt="" className="w-7 h-7 md:w-5 md:h-5" />
              </span>
              <span className="sr-only md:not-sr-only">{item.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

import { navItems } from "../data/navigation";

interface MobileNavProps {
  activeHash: string;
  onSelect: (href: string) => void;
}

export function MobileNav({ activeHash, onSelect }: MobileNavProps) {
  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.href === activeHash),
  );
  const activeItem = navItems[activeIndex] ?? navItems[0];
  const ActiveIcon = activeItem.icon;
  const notchCenterPercent = (activeIndex + 0.5) * (100 / navItems.length);

  return (
    <>
      {/* Desktop navigation */}
      <ul id="menu-desktop" className="hidden md:flex md:gap-6 w-auto items-center">
        {navItems.map((item) => {
          const isActive = item.href === activeHash;
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => onSelect(item.href)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-2 text-base font-semibold transition-colors duration-300 hover:text-orange-300 ${
                  isActive ? "text-orange-300" : "text-white"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>

      {/* Mobile bottom navigation with sliding concave cutout */}
      <div
        className="md:hidden relative w-full select-none"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        {/* Sliding concave cutout backdrop (transparent above the curve) */}
        <div
          aria-hidden="true"
          className="mobile-nav-notch-shadow pointer-events-none absolute inset-x-0 top-0 bottom-0 overflow-hidden rounded-t-2xl"
        >
          <div
            className="mobile-nav-motion relative h-16 w-full transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${notchCenterPercent}%)` }}
          >
            <div
              className="absolute top-0 h-16"
              style={{ width: "calc(200% + 140px)", left: "calc(-100% - 70px)" }}
            >
              <div
                className="absolute left-0 top-0 h-full"
                style={{
                  width: "calc(50% - 64px)",
                  background: "linear-gradient(180deg, #1d4ed8 0%, #1e40af 50%, #312e81 100%)",
                }}
              />
              <div
                className="absolute right-0 top-0 h-full"
                style={{
                  width: "calc(50% - 64px)",
                  background: "linear-gradient(180deg, #1d4ed8 0%, #1e40af 50%, #312e81 100%)",
                }}
              />
              <svg
                width="140"
                height="64"
                viewBox="0 0 140 64"
                preserveAspectRatio="none"
                className="absolute left-1/2 top-0 z-10 block h-16 w-[140px] -translate-x-1/2"
              >
                <defs>
                  <linearGradient id="mobileNavNotchGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="50%" stopColor="#1e40af" />
                    <stop offset="100%" stopColor="#312e81" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 0 L 14 0 C 28 0 36 6 44 15 C 52 24 60 27 70 27 C 80 27 88 24 96 15 C 104 6 112 0 126 0 L 140 0 L 140 64 L 0 64 Z"
                  fill="url(#mobileNavNotchGrad)"
                />
              </svg>
            </div>
          </div>
          {/* Safe-area continuation fill */}
          <div
            className="w-full bg-indigo-900"
            style={{ height: "env(safe-area-inset-bottom, 0px)" }}
          />
        </div>

        {/* Floating active orange circle aligned with the concave notch */}
        <div
          aria-hidden="true"
          className="mobile-nav-motion pointer-events-none absolute -top-[36px] left-0 z-20 flex w-1/4 justify-center transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 shadow-[0_8px_20px_rgba(249,115,22,0.45)] ring-2 ring-white/25">
            <ActiveIcon className="h-7 w-7 text-white" strokeWidth={2.2} aria-hidden="true" />
          </span>
        </div>

        {/* Interactive 4-column grid */}
        <ul id="menu" className="relative z-10 grid h-16 grid-cols-4 items-center">
          {navItems.map((item) => {
            const isActive = item.href === activeHash;
            const Icon = item.icon;
            return (
              <li key={item.href} className="h-full">
                <a
                  href={item.href}
                  onClick={() => onSelect(item.href)}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className="flex h-full w-full flex-col items-center justify-center gap-1 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 rounded-t-xl"
                >
                  {isActive ? (
                    <span className="sr-only">{item.label}</span>
                  ) : (
                    <>
                      <Icon
                        className="h-5 w-5 text-blue-100/90 transition-transform duration-200"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="text-[10px] font-medium leading-none text-blue-100/90">
                        {item.mobileLabel}
                      </span>
                    </>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

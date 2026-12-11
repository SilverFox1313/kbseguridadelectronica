import { useCallback, useEffect, useRef, useState } from "react";
import { navItems } from "../data/navigation";
import { MobileNav } from "./MobileNav";

function getNormalizedHash(): string {
  const hash = window.location.hash || "#home";
  const matched = navItems.find((item) => item.href === hash);
  return matched ? matched.href : navItems[0].href;
}

export function Navbar() {
  const [activeHash, setActiveHash] = useState<string>(() => getNormalizedHash());
  const suppressScrollSpyUntilRef = useRef<number>(0);

  const handleSelect = useCallback((href: string) => {
    suppressScrollSpyUntilRef.current = Date.now() + 700;
    setActiveHash(href);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(getNormalizedHash());
    };

    let rafId = 0;

    const updateActiveSectionFromScroll = () => {
      if (Date.now() < suppressScrollSpyUntilRef.current) return;

      const docEl = document.documentElement;
      const nearBottom = window.innerHeight + window.scrollY >= docEl.scrollHeight - 48;
      if (nearBottom) {
        setActiveHash("#contact");
        return;
      }

      const threshold = window.innerHeight * 0.4;
      let nextHash = navItems[0].href;

      for (const item of navItems) {
        const section = document.querySelector(item.href);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= threshold) {
          nextHash = item.href;
        }
      }

      setActiveHash(nextHash);
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSectionFromScroll);
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 inset-x-0 z-50 w-full bg-transparent text-white md:static md:bg-gradient-to-r md:from-indigo-800 md:via-blue-700 md:to-blue-600"
    >
      <div className="max-w-[1100px] w-full mx-auto flex justify-between items-center md:items-start md:px-0 md:pt-3">
        <img
          src="/img/logo.gif"
          alt="KB Seguridad Electrónica"
          className="hidden md:block h-16 w-auto shrink-0 object-contain rounded-lg"
        />
        <MobileNav activeHash={activeHash} onSelect={handleSelect} />
      </div>
    </nav>
  );
}

import { useEffect, useState } from "react";
import { navItems } from "../data/navigation";
import { MobileNav } from "./MobileNav";

function getNormalizedHash(): string {
  const hash = window.location.hash || "#home";
  const matched = navItems.find((item) => item.href === hash);
  return matched ? matched.href : navItems[0].href;
}

export function Navbar() {
  const [activeHash, setActiveHash] = useState<string>(() => getNormalizedHash());

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(getNormalizedHash());
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 w-full overflow-visible rounded-t-2xl rounded-b-none bg-gradient-to-r from-indigo-800 via-blue-700 to-blue-600 text-white shadow-[0_-8px_24px_rgba(15,23,42,0.22)] md:static md:w-full md:rounded-none md:shadow-none">
      <div className="max-w-[1100px] w-full mx-auto flex justify-between items-center md:px-0">
        <img
          src="/img/logo.gif"
          alt="KB Seguridad Electrónica"
          className="hidden md:block h-16 w-16 rounded-lg"
        />
        <MobileNav activeHash={activeHash} onSelect={setActiveHash} />
      </div>
    </nav>
  );
}

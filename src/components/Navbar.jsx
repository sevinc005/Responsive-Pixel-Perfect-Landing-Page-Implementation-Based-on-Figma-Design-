import { useState, useEffect } from "react";
import LogoIcon from "./LogoIcon"; 

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Linkləri ID və Ad olaraq ayırırıq ki, heç bir qarışıqlıq olmasın
  const navLinks = [
    { id: "home", label: "Home" },
    { id: "portfolio", label: "Portfolio" },
    { id: "skills", label: "Skills" },
    { id: "about", label: "About Me" }, // Href #about olacaq, ekranda About Me yazılacaq
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent py-[50px] transition-all duration-300">
      <div className="max-w-[1728px] mx-auto px-[100px] h-[120px] flex items-center justify-between">
        
        {/* Sol tərəf: Logo */}
        <div className="flex items-center gap-3">
          <LogoIcon /> 
          <span className="text-2xl font-bold tracking-tight text-black dark:text-white transition-colors duration-300 select-none">
            tian
          </span>
        </div>

        {/* Orta tərəf: Naviqasiya Linkləri */}
        <nav className="flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`} 
              className="text-base font-medium text-black dark:text-white hover:text-brand-purple transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Sağ tərəf: Switch və Düymə */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="relative w-[56px] h-[32px] rounded-full p-[4px] border border-zinc-300 dark:border-zinc-800 flex items-center cursor-pointer bg-zinc-950 dark:bg-[#FFEC70] transition-colors duration-300"
            aria-label="Toggle Theme"
          >
            {/* Sürüşən daxili dairə */}
            <div
              className={`w-[24px] h-[24px] rounded-full shadow-sm flex items-center justify-center text-[12px] transition-transform duration-300 ${
                darkMode ? "translate-x-[24px] bg-zinc-950" : "translate-x-0 bg-white"
              }`}
            >
              {darkMode ? "🌙" : "☀️"}
            </div>
          </button>

          <a
            href="#contact"
            className="px-6 py-[12px] bg-black text-white dark:bg-brand-purple rounded-[8px] text-sm font-medium hover:bg-opacity-90 transition-all duration-300"
          >
            Contact Me
          </a>
        </div>

      </div>
    </header>
  );
}
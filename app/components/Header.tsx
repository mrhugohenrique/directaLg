"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: "about", label: "Sobre" },
  { id: "services", label: "Serviços" },
  { id: "contact", label: "Contato" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        isScrolled
          ? "border-[#e5dfd5] bg-[#faf8f4]/95 backdrop-blur-sm"
          : "border-[#e5dfd5]/70 bg-[#faf8f4]"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-baseline gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a6b2f] focus-visible:ring-offset-2"
          >
            <span className="font-serif text-xl font-medium tracking-tight text-[#172026]">
              L&amp;G Directa
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#7b848a] sm:inline">
              Consultoria
            </span>
          </button>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-[#525b61] transition-colors hover:text-[#172026] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a6b2f] focus-visible:ring-offset-2"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="rounded-md bg-[#172026] px-4 py-2 text-sm font-medium text-[#faf8f4] transition-colors hover:bg-[#27343d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a6b2f] focus-visible:ring-offset-2"
            >
              Agendar conversa
            </button>
          </nav>

          <div className="md:hidden">
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#e5dfd5] text-[#172026] transition-colors hover:bg-[#f3efe7]"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-[#e5dfd5] md:hidden"
            >
              <nav className="flex flex-col gap-1 py-3" aria-label="Navegação móvel">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="rounded-md px-3 py-2 text-left text-sm font-medium text-[#525b61] transition-colors hover:bg-[#f3efe7] hover:text-[#172026]"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;

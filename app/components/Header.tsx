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
          ? "border-background-warm-dark bg-background-cream/95 backdrop-blur-xs"
          : "border-background-warm-dark/70 bg-background-cream"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-baseline gap-2.5 text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bronze focus-visible:ring-offset-2"
          >
            <span className="font-serif text-xl font-medium tracking-tight text-brand-dark">
              L&amp;G Directa
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-brand-light sm:inline">
              Consultoria
            </span>
          </button>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-brand-medium transition-colors hover:text-brand-dark focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bronze focus-visible:ring-offset-2"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="rounded-md bg-brand-dark px-4 py-2 text-sm font-medium text-background-cream transition-colors hover:bg-[#27343d] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bronze focus-visible:ring-offset-2"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-background-warm-dark text-brand-dark transition-colors hover:bg-background-warm"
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
              className="overflow-hidden border-t border-background-warm-dark md:hidden"
            >
              <nav className="flex flex-col gap-1 py-3" aria-label="Navegação móvel">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="rounded-md px-3 py-2 text-left text-sm font-medium text-brand-medium transition-colors hover:bg-background-warm hover:text-brand-dark"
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

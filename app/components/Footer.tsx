"use client";

import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { FacebookIcon, LinkedinIcon, TwitterIcon } from "./icons/social";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: LinkedinIcon, href: "#contact", label: "LinkedIn" },
    { icon: FacebookIcon, href: "#contact", label: "Facebook" },
    { icon: TwitterIcon, href: "#contact", label: "Twitter" },
  ];

  const contactInfo = [
    { icon: Phone, text: "+55 71 99904-0095", href: "tel:+5571999040095" },
    { icon: Mail, text: "contato@lgdirecta.com.br", href: "mailto:contato@lgdirecta.com.br" },
    { icon: MapPin, text: "Salvador, Bahia - Brasil", href: "#contact" },
  ];

  return (
    <footer className="bg-brand-dark py-14 text-background-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 pb-10 md:grid-cols-3">
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-medium">L&amp;G Directa</h3>
            <p className="max-w-xs text-sm leading-relaxed text-background-cream/70">
              Consultoria especializada em governança corporativa, governança de TI, planejamento
              estratégico e inteligência de negócios.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-background-cream/60">
              Contato
            </h4>
            <div className="space-y-2.5 text-sm">
              {contactInfo.map((item) => (
                <a
                  key={item.text}
                  href={item.href}
                  className="flex items-center gap-2.5 text-background-cream/80 transition-colors hover:text-background-cream"
                >
                  <item.icon className="h-4 w-4 text-[#c2975a]" />
                  <span>{item.text}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-background-cream/60">
              Canais
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-background-cream/80 transition-colors hover:border-white/30 hover:text-background-cream"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-background-cream/55 sm:flex-row">
          <p>&copy; {currentYear} L&amp;G Directa Consultoria. Todos os direitos reservados.</p>
          <p>Desenvolvido por Hugo Henrique</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

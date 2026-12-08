/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    alt: "Indicadores gerenciais e inteligência de negócios",
    tag: "01 · Inteligência de Negócios",
    caption: "Painéis gerenciais, revisão de processos e suporte à decisão executiva.",
  },
  {
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    alt: "Equipe executiva em estruturação de governança corporativa",
    tag: "02 · Governança Corporativa e TI",
    caption: "Controladoria, auditoria de processos e conformidade com COBIT, ITIL e ISO 27000.",
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
    alt: "Planejamento estratégico participativo e gestão de riscos",
    tag: "03 · Planejamento Estratégico",
    caption: "Elaboração participativa de cenários, riscos e acompanhamento por Balanced Scorecard.",
  },
];

const Hero = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5500, stopOnInteraction: true }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section className="bg-background-cream py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-brand-bronze">
              Consultoria Empresarial · Desde 2001
            </p>
            <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-brand-dark sm:text-5xl">
              Governança, estratégia e clareza para decisões corporativas.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-medium sm:text-lg">
              Há 25 anos oferecemos soluções sob medida em governança corporativa e de TI,
              planejamento estratégico e inteligência de negócios para garantir continuidade e
              desempenho sustentável.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("services")}
                className="inline-flex items-center gap-2 rounded-md bg-brand-dark px-5 py-3 text-sm font-medium text-background-cream transition-colors hover:bg-[#27343d] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bronze focus-visible:ring-offset-2"
              >
                Conhecer serviços
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center rounded-md border border-[#d6cfc2] bg-white px-5 py-3 text-sm font-medium text-brand-dark transition-colors hover:bg-background-warm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-bronze focus-visible:ring-offset-2"
              >
                Falar com um consultor
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-background-warm-dark pt-6">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-brand-light">
                  Experiência
                </dt>
                <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-brand-dark">
                  25 anos
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-brand-light">
                  Frameworks
                </dt>
                <dd className="mt-1 font-mono text-sm font-medium text-brand-dark">
                  COBIT · ITIL · BSC
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-brand-light">
                  Atuação
                </dt>
                <dd className="mt-1 font-mono text-sm font-medium text-brand-dark">
                  Salvador · BA
                </dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <div className="overflow-hidden rounded-lg border border-background-warm-dark bg-white">
              <div className="embla" ref={emblaRef}>
                <div className="embla__container">
                  {slides.map((slide, index) => (
                    <div key={index} className="embla__slide">
                      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#ebe5d9]">
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div className="border-t border-background-warm-dark bg-white px-5 py-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-bronze">
                          {slide.tag}
                        </p>
                        <p className="mt-1 text-sm text-brand-medium">{slide.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-background-warm-dark bg-background-cream px-5 py-2.5">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
                  {slides.map((slide, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(index)}
                      aria-label={`Ir para slide ${index + 1}: ${slide.tag}`}
                      className={`h-1.5 rounded-full transition-all ${
                        selectedIndex === index ? "w-6 bg-brand-dark" : "w-2 bg-[#d6cfc2]"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollPrev()}
                    aria-label="Slide anterior"
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-background-warm-dark bg-white text-brand-medium transition-colors hover:bg-background-warm hover:text-brand-dark"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => emblaApi?.scrollNext()}
                    aria-label="Próximo slide"
                    className="inline-flex h-7 w-7 items-center justify-center rounded border border-background-warm-dark bg-white text-brand-medium transition-colors hover:bg-background-warm hover:text-brand-dark"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
